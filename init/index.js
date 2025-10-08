const mongoose = require("mongoose");
const Listing = require("../models/listing");
const initdata = require("./data.js");
const mongourl = "mongodb://127.0.0.1:27017/airbnb";

main()
  .then(() => {
    console.log("connection successfull");
  })
  .catch((err) => {
    console.log(err);
  });
async function main() {
  await mongoose.connect(mongourl);
}

const initdb = async () => {
  await Listing.deleteMany({});
  initdata.data = initdata.data.map((obj) => ({
    ...obj,
    owner: "68caaac81d6dba2a4cde36f7",
  }));
  await Listing.insertMany(initdata.data);
  console.log("saved");
};
initdb();
