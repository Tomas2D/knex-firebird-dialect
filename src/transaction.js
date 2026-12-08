import Transaction from "knex/lib/execution/transaction";

class Transaction_Firebird extends Transaction {
  /**
   * @param {import('node-firebird-driver-native').Attachment} conn
   * @returns {Promise<unknown>}
   */
  async begin(conn) {
    const transaction = await conn.startTransaction({
      isolation: this.isolationLevel || "READ_COMMITTED",
      // The driver's READ_COMMITTED default is NO_RECORD_VERSION, where reads
      // wait for uncommitted row versions of other transactions
      readCommittedMode: "RECORD_VERSION",
      ...(this.readOnly && {
        accessMode: "READ_ONLY",
      }),
    });
    this._transaction = transaction;
    // Queries run on this connection until commit/rollback join it (see _execute)
    conn._transaction = transaction;
    return transaction;
  }

  savepoint() {
    throw new Error("savepoints not implemented");
  }

  release() {
    throw new Error("releasing savepoints not implemented");
  }

  async commit(conn, value) {
    this._completed = true;
    try {
      await this._transaction.commit();
    } finally {
      conn._transaction = undefined;
    }
    this._resolver(value);
  }

  async rollback(conn, error) {
    this._completed = true;
    // Always end the Firebird transaction, otherwise it stays open on the attachment
    // (holding its locks and the OIT) until the connection is destroyed
    try {
      await this._transaction?.rollback();
    } catch (rollbackError) {
      if (!error) {
        this._rejecter(rollbackError);
        return;
      }
    } finally {
      conn._transaction = undefined;
    }
    if (error) {
      this._rejecter(error);
    } else {
      this._resolver();
    }
  }

  rollbackTo() {
    throw new Error("rolling back to savepoints not implemented");
  }
}

export default Transaction_Firebird;
