import knexLib from "knex";
import client from "../src";
import path from "path";
import os from "os";
import * as fs from "fs";

const generateConfig = () => ({
  client,
  connection: {
    host: "127.0.0.1",
    port: 3050,
    username: process.env.ISC_USER || "SYSDBA",
    password: process.env.ISC_PASSWORD || "masterkey",
    database: path.join(os.tmpdir(), `firebird-knex-dialect-${Date.now()}.fdb`),
    lowercase_keys: true,
  },
  pool: { min: 1, max: 1 },
  createDatabaseIfNotExists: true,
  debug: false,
  libraryPath: process.env.LIBRARY_PATH,
});

describe("Basic operations", () => {
  let knex;
  const knexConfig = generateConfig();

  beforeAll(() => {
    knex = knexLib(knexConfig);
  });

  afterAll(async () => {
    await knex.destroy();
    await fs.promises.unlink(knexConfig.connection.database).catch(() => {});
  });

  it("Test connection", async () => {
    await knex.raw("SELECT 1 FROM RDB$DATABASE");
  });

  it("Create tables", async () => {
    expect(await knex.schema.hasTable("users")).toBe(false);
    expect(await knex.schema.hasTable("accounts")).toBe(false);

    await knex.schema
      .createTable("users", function (table) {
        table.increments("id").primary();
        table.string("role").collate();
        table.string("user_name", 100).comment("User Name");
        table.binary("binary_data");
        table.specificType("status", "char(1)");
      })
      .createTable("accounts", function (table) {
        table.increments("id").primary();
        table.string("account_name").collate("utf8");
        table.integer("user_id").unsigned().references("users.id");
      });

    expect(await knex.schema.hasTable("users")).toBe(true);
    expect(await knex.schema.hasColumn("users", "id")).toBe(true);
    expect(await knex.schema.hasColumn("users", "status")).toBe(true);

    expect(await knex.schema.hasTable("accounts")).toBe(true);
    expect(await knex.schema.hasColumn("accounts", "user_id")).toBe(true);
    expect(await knex.schema.hasColumn("accounts", "some_column")).toBe(false);

    expect(await knex("users").columnInfo()).toBeTruthy();
  });

  it("Not implemented functions", async () => {
    const trx = await knex.transaction();
    expect(trx.isCompleted()).toBe(false);
    await trx.commit();
    expect(trx.isCompleted()).toBe(true);
    await expect(() => trx.savepoint()).rejects.toThrow();
    await expect(() => knex.schema.renameTable("X", "Y")).rejects.toThrow();
  });

  it("Insert data into tables", async () => {
    await new Promise((resolve) =>
      knex.transaction(async (rtx) => {
        expect(
          await knex
            .transacting(rtx)
            .returning("id")
            .insert({
              id: 1,
              user_name: "Tomáš 😎",
              role: "user",
              binary_data: Buffer.from("Binary data for Tomáš 😎"),
              status: "A",
            })
            .into("users")
        ).toStrictEqual([
          {
            id: 1,
          },
        ]);

        expect(
          await knex
            .transacting(rtx)
            .returning("user_name")
            .insert({
              id: 2,
              user_name: "Adam",
              role: "user",
              binary_data: Buffer.from("Binary data for Adam"),
              status: "B",
            })
            .into("users")
        ).toStrictEqual([
          {
            user_name: "Adam",
          },
        ]);

        expect(
          await knex
            .transacting(rtx)
            .returning(["id", "role"])
            .insert({
              id: 3,
              user_name: "Lucas",
              role: "user",
              binary_data: Buffer.from("Binary data for Lucas"),
              status: "C",
            })
            .into("users")
        ).toStrictEqual([
          {
            id: 3,
            role: "user",
          },
        ]);

        expect(
          await knex
            .transacting(rtx)
            .table("accounts")
            .insert({ id: 101, account_name: "knex", user_id: 1 })
        ).toStrictEqual([]);

        resolve();
      })
    );

    const users = await knex.select("*").from("users");
    expect(users).toMatchSnapshot();

    const accounts = await knex.select("*").from("accounts");
    expect(accounts).toMatchSnapshot();

    expect(await knex.count().first().from("users")).toMatchInlineSnapshot(`
      {
        "count": 3,
      }
    `);
    expect(await knex.count().first().from("accounts")).toMatchInlineSnapshot(`
      {
        "count": 1,
      }
    `);
  });

  it("Raw queries with RETURNING", async () => {
    await knex.schema.createTable("returning_test", (table) => {
      table.integer("id").primary();
      table.integer("counter");
    });

    try {
      const inserted = await knex.raw(
        "insert into returning_test (id, counter) values (?, ?) returning id, counter",
        [1, 1]
      );
      expect(inserted.rows).toStrictEqual([{ id: 1, counter: 1 }]);

      const updated = await knex.raw(
        "update returning_test set counter = counter + 1 where id = ? returning counter",
        [1]
      );
      expect(updated.rows).toStrictEqual([{ counter: 2 }]);

      const withoutReturning = await knex.raw(
        "update returning_test set counter = counter + 1 where id = ?",
        [1]
      );
      expect(withoutReturning.rows).toStrictEqual([]);

      expect(await knex("returning_test").select("counter")).toStrictEqual([
        { counter: 3 },
      ]);
    } finally {
      await knex.schema.dropTable("returning_test");
    }
  });

  it("Sorting", async () => {
    await expect(knex.distinct("id").from("users").orderBy("id", "desc"))
      .resolves.toMatchInlineSnapshot(`
      [
        {
          "id": 3,
        },
        {
          "id": 2,
        },
        {
          "id": 1,
        },
      ]
    `);
  });

  it("Filtering", async () => {
    await expect(
      knex.select().from("users").where({
        user_name: "Adam",
      })
    ).resolves.toMatchSnapshot();
  });

  it("Left join", async () => {
    await expect(
      knex("users")
        .join("accounts", "users.id", "accounts.user_id")
        .select(
          "users.user_name as user_name",
          "accounts.account_name as account"
        )
    ).resolves.toMatchSnapshot();
  });

  it("Test limits", async () => {
    await expect(
      knex("users").select("*").whereIn(["role"], ["user"]).offset(2).limit(2)
    ).resolves.toMatchSnapshot();
  });

  it("Select one", async () => {
    const results = await knex("users").select("status");
    for (const result of results) {
      expect(result.status.length).toBe(1);
    }
  });

  it("Select one", async () => {
    await expect(knex("users").first("*")).resolves.toMatchInlineSnapshot(`
      {
        "binary_data": {
          "data": [
            66,
            105,
            110,
            97,
            114,
            121,
            32,
            100,
            97,
            116,
            97,
            32,
            102,
            111,
            114,
            32,
            84,
            111,
            109,
            195,
            161,
            197,
            161,
            32,
            240,
            159,
            152,
            142,
          ],
          "type": "Buffer",
        },
        "id": 1,
        "role": "user",
        "status": "A",
        "user_name": "Tomáš 😎",
      }
    `);
  });

  it("Test pluck", async () => {
    await expect(knex("users").pluck("id")).resolves.toMatchInlineSnapshot(`
      [
        1,
        2,
        3,
      ]
    `);
  });

  it("Drop tables", async () => {
    await knex.schema.dropTable("accounts");
    await knex.schema.dropTable("users");

    await knex.schema.dropTableIfExists("accounts");
    await knex.schema.dropTableIfExists("users");

    await expect(knex.schema.hasTable("accounts")).resolves.toBe(false);
    await expect(knex.schema.hasTable("users")).resolves.toBe(false);
  });

  it("Reads blobs spanning multiple segments", async () => {
    await knex.schema.createTable("blob_test", (table) => {
      table.integer("id").primary();
      table.binary("data");
    });

    try {
      // Larger than a single blob segment (64KB)
      const data = Buffer.alloc(256 * 1024);
      for (let i = 0; i < data.length; i++) {
        data[i] = (i % 251) + 1;
      }
      await knex("blob_test").insert({ id: 1, data });

      const row = await knex("blob_test").first("data");
      expect(row.data.length).toBe(data.length);
      expect(row.data.equals(data)).toBe(true);
    } finally {
      await knex.schema.dropTable("blob_test");
    }
  });

  it("Transaction - not implemented parts", (done) => {
    knex.transaction((rtx) => {
      expect(rtx.savepoint).rejects.toThrow(
        new Error("savepoints not implemented")
      );

      rtx.commit();
      done();
    });
  });

  it("Transaction - error", async () => {
    await expect(
      knex.transaction(async (rtx) => {
        await knex
          .transacting(rtx)
          .returning("id")
          .insert({
            id: 1,
          })
          .into("users");
      })
    ).rejects.toThrow();
  });
});

describe("DDL", () => {
  let knex;
  const tableName = "ddl";
  const knexConfig = generateConfig();

  beforeAll(async () => {
    knex = knexLib(knexConfig);
    await new Promise((resolve) => setTimeout(resolve, 400));
  });

  afterAll(async () => {
    await knex.destroy();
    await fs.promises.unlink(knexConfig.connection.database).catch(() => {});
  });

  it("Test connection", async () => {
    await knex.raw("SELECT 1 FROM RDB$DATABASE");
  });

  it("Create table", async () => {
    expect(await knex.schema.hasTable("ddl")).toBe(false);

    await knex.schema.createTable("ddl", function (table) {
      table.string("id").primary();
      table.string("col_a").nullable();
      table.integer("col_b").notNullable();
      table.integer("col_d").nullable();
    });

    expect(await knex.schema.hasTable("ddl")).toBe(true);
  });

  it("Rename table columns", async () => {
    const oldName = "col_d";
    const newName = "col_d_renamed";

    expect(await knex.schema.hasColumn(tableName, oldName)).toBe(true);
    expect(await knex.schema.hasColumn(tableName, newName)).toBe(false);

    await knex.schema
      .table(tableName, (table) => table.renameColumn(oldName, newName))
      .then();

    expect(await knex.schema.hasColumn(tableName, oldName)).toBe(false);
    expect(await knex.schema.hasColumn(tableName, newName)).toBe(true);

    await knex.schema
      .table(tableName, (table) => table.renameColumn(newName, oldName))
      .then();

    expect(await knex.schema.hasColumn(tableName, oldName)).toBe(true);
    expect(await knex.schema.hasColumn(tableName, newName)).toBe(false);
  });

  it("Create & Drop column", async () => {
    expect(await knex.schema.hasColumn(tableName, "tmp")).toBe(false);
    await knex.schema
      .alterTable(tableName, (table) => table.string("tmp").nullable())
      .then();
    expect(await knex.schema.hasColumn(tableName, "tmp")).toBe(true);
    await knex.schema
      .table(tableName, (table) => table.dropColumn("tmp"))
      .then();
    expect(await knex.schema.hasColumn(tableName, "tmp")).toBe(false);
  });
});

describe("Connection lifecycle", () => {
  let knex;
  const knexConfig = {
    ...generateConfig(),
    pool: { min: 1, max: 2 },
  };
  knexConfig.connection.database = knexConfig.connection.database.replace(
    ".fdb",
    "-lifecycle.fdb"
  );

  // Every query runs in its own Firebird transaction, so 1 means nothing leaked
  // (system attachments such as the garbage collector are excluded)
  const countOpenTransactions = async () => {
    const {
      rows: [{ cnt }],
    } = await knex.raw(
      "SELECT COUNT(*) AS cnt FROM MON$TRANSACTIONS t" +
        " JOIN MON$ATTACHMENTS a ON a.MON$ATTACHMENT_ID = t.MON$ATTACHMENT_ID" +
        " WHERE a.MON$SYSTEM_FLAG = 0"
    );
    return Number(cnt);
  };

  beforeAll(async () => {
    knex = knexLib(knexConfig);
    await knex.schema.createTable("locks", (table) => {
      table.integer("id").primary();
      table.integer("val");
    });
    await knex.insert({ id: 1, val: 0 }).into("locks");
  });

  afterAll(async () => {
    await knex.destroy();
    await fs.promises.unlink(knexConfig.connection.database).catch(() => {});
  });

  it("Failed transaction does not leave a Firebird transaction open", async () => {
    await expect(
      knex.transaction(async () => {
        throw new Error("boom");
      })
    ).rejects.toThrow("boom");

    expect(await countOpenTransactions()).toBe(1);
  });

  it("Shares one native client between connections of all pools", async () => {
    const otherKnex = knexLib(knexConfig);
    const [first, second, other] = await Promise.all([
      knex.client.acquireRawConnection(),
      knex.client.acquireRawConnection(),
      otherKnex.client.acquireRawConnection(),
    ]);
    try {
      expect(second.client).toBe(first.client);
      expect(other.client).toBe(first.client);

      // Closing one connection must not affect the client of the others
      await knex.client.destroyRawConnection(first);
      expect(await knex.client.validateConnection(second)).toBe(true);
      expect(await otherKnex.client.validateConnection(other)).toBe(true);
    } finally {
      await knex.client.destroyRawConnection(second);
      await otherKnex.client.destroyRawConnection(other);
      await otherKnex.destroy();
    }
  });

  it("Forgets a connection lost during a query", async () => {
    const lost = await knex.client.acquireRawConnection();
    const { client: nativeClient } = lost;
    const {
      response: { rows },
    } = await knex.client._query(
      lost,
      "SELECT CURRENT_CONNECTION AS id FROM RDB$DATABASE"
    );
    expect(nativeClient.attachments.has(lost)).toBe(true);

    const query = knex.client._query(
      lost,
      "SELECT COUNT(*) FROM RDB$FIELDS a, RDB$FIELDS b, RDB$FIELDS c"
    );
    const failure = expect(query).rejects.toThrow();
    await new Promise((resolve) => setTimeout(resolve, 100));
    await knex.raw(
      `DELETE FROM MON$ATTACHMENTS WHERE MON$ATTACHMENT_ID = ${rows[0].id}`
    );
    await failure;

    // What the pool does before it hands out the connection again
    expect(await knex.client.validateConnection(lost)).toBe(false);
    await knex.client.destroyRawConnection(lost).catch(() => {});

    expect(nativeClient.attachments.has(lost)).toBe(false);
  });

  it("Validates pooled connections", async () => {
    const connection = await knex.client.acquireConnection();
    try {
      expect(await knex.client.validateConnection(connection)).toBe(true);
    } finally {
      await knex.client.releaseConnection(connection);
    }
  });

  it("Cancels a query waiting on a lock", async () => {
    const holder = await knex.client.acquireConnection();
    const lockTransaction = await holder.startTransaction();
    try {
      await holder.execute(
        lockTransaction,
        "UPDATE locks SET val = 1 WHERE id = 1"
      );

      const startedAt = Date.now();
      await expect(
        knex
          .raw("UPDATE locks SET val = 2 WHERE id = 1")
          .timeout(500, { cancel: true })
      ).rejects.toThrow("Defined query timeout of 500ms exceeded");
      expect(Date.now() - startedAt).toBeLessThan(5000);
    } finally {
      await lockTransaction.rollback();
      await knex.client.releaseConnection(holder);
    }

    // The cancelled connection is back in the pool and usable
    await knex.raw("UPDATE locks SET val = 3 WHERE id = 1");
    const {
      rows: [{ val }],
    } = await knex.raw("SELECT val FROM locks WHERE id = 1");
    expect(val).toBe(3);
  });
});

describe("Transactions", () => {
  let knex;
  const knexConfig = {
    ...generateConfig(),
    pool: { min: 1, max: 2 },
  };
  knexConfig.connection.database = knexConfig.connection.database.replace(
    ".fdb",
    "-transactions.fdb"
  );

  const countOpenTransactions = async () => {
    const {
      rows: [{ cnt }],
    } = await knex.raw(
      "SELECT COUNT(*) AS cnt FROM MON$TRANSACTIONS t" +
        " JOIN MON$ATTACHMENTS a ON a.MON$ATTACHMENT_ID = t.MON$ATTACHMENT_ID" +
        " WHERE a.MON$SYSTEM_FLAG = 0"
    );
    return Number(cnt);
  };

  const ids = async () =>
    (await knex("items").select("id").orderBy("id")).map(({ id }) => id);

  beforeAll(async () => {
    knex = knexLib(knexConfig);
    await knex.schema.createTable("items", (table) => {
      table.integer("id").primary();
    });
  });

  beforeEach(async () => {
    await knex("items").del();
  });

  afterAll(async () => {
    await knex.destroy();
    await fs.promises.unlink(knexConfig.connection.database).catch(() => {});
  });

  it("Runs all queries of a transaction in one Firebird transaction", async () => {
    const txIds = await knex.transaction(async (trx) => {
      const first = await trx.raw(
        "SELECT CURRENT_TRANSACTION AS tx FROM RDB$DATABASE"
      );
      const second = await trx.raw(
        "SELECT CURRENT_TRANSACTION AS tx FROM RDB$DATABASE"
      );
      return [first.rows[0].tx, second.rows[0].tx];
    });
    expect(txIds[0]).toBe(txIds[1]);
  });

  it("Reads without waiting for uncommitted row versions", async () => {
    const {
      rows: [{ mode }],
    } = await knex.transaction((trx) =>
      trx.raw(
        "SELECT MON$ISOLATION_MODE AS mode FROM MON$TRANSACTIONS" +
          " WHERE MON$TRANSACTION_ID = CURRENT_TRANSACTION"
      )
    );
    // 2 = READ COMMITTED RECORD_VERSION; 4 = READ CONSISTENCY, which Firebird 4
    // forces for every READ COMMITTED transaction by default (ReadConsistency = 1).
    // Either way reads don't wait; 3 (NO_RECORD_VERSION) would.
    expect([2, 4]).toContain(mode);
  });

  it("Commits writes of a successful transaction", async () => {
    await knex.transaction(async (trx) => {
      await trx("items").insert({ id: 1 });
      await trx("items").insert({ id: 2 });
    });
    expect(await ids()).toStrictEqual([1, 2]);
  });

  it("Rolls back writes of a failed transaction", async () => {
    await expect(
      knex.transaction(async (trx) => {
        await trx("items").insert({ id: 1 });
        throw new Error("boom");
      })
    ).rejects.toThrow("boom");
    expect(await ids()).toStrictEqual([]);
    expect(await countOpenTransactions()).toBe(1);
  });

  it("Rolls back writes when a statement fails", async () => {
    await expect(
      knex.transaction(async (trx) => {
        await trx("items").insert({ id: 1 });
        await trx("items").insert({ id: 1 });
      })
    ).rejects.toThrow();
    expect(await ids()).toStrictEqual([]);
  });

  it("Supports explicit commit and rollback", async () => {
    const committed = await knex.transaction();
    await committed("items").insert({ id: 1 });
    await committed.commit();

    const rolledBack = await knex.transaction();
    await rolledBack("items").insert({ id: 2 });
    await rolledBack.rollback();

    expect(await ids()).toStrictEqual([1]);
    expect(await countOpenTransactions()).toBe(1);
  });

  it("Hides uncommitted writes from other connections", async () => {
    const trx = await knex.transaction();
    try {
      await trx("items").insert({ id: 1 });
      expect((await trx("items").select("id")).length).toBe(1);
      expect(await ids()).toStrictEqual([]);
    } finally {
      await trx.rollback();
    }
  });

  it("Reads blobs inside a transaction", async () => {
    await knex.schema.createTable("trx_blobs", (table) => {
      table.integer("id").primary();
      table.binary("data");
    });
    try {
      const data = Buffer.from("blob read in a transaction");
      const row = await knex.transaction(async (trx) => {
        await trx("trx_blobs").insert({ id: 1, data });
        return trx("trx_blobs").first("data");
      });
      expect(row.data.equals(data)).toBe(true);
    } finally {
      await knex.schema.dropTable("trx_blobs");
    }
  });
});
