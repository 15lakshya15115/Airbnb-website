class Expresserror extends Error {
  constructor(statuscode, message) {
    super();
    this.statuscode = status;
    this.message = message;
  }
}
module.exports = Expresserror;
