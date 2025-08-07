const mongoose = require("mongoose")
const initData = require("./data.js")
const Listing = require("../models/listing.js");

const URL = "mongodb://127.0.0.1:27017/TravelHub";

main()
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner:"684148d8dac42516ab5ca83d"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
}

initDB();