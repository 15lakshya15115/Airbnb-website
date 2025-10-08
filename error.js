class Expresserror extends Error {
  constructor(status, message) {
    super(message);
    this.status = status || 500;
    this.name = "Expresserror";
  }
}
module.exports = Expresserror;
