const mongoose = require("mongoose");
const initData = require("./data");
const Listing = require("../models/listing");
const MONGO_URL = "mongodb://127.0.0.1:27017/WanderLust";

main()
  .then(() => {
    initDB();
    console.log("connected to DB");
  })
  .catch((err) => {
    console.error("DB connection error : ", err);
  });
async function main() {
  try {
    await mongoose.connect(MONGO_URL);
  } catch (err) {
    console.error(err);
  }
}

const initDB = async () => {
  try {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
      ...obj,
      Owner: "694b99639f8054392b377235",
    }));
    const listing = await Listing.insertMany(initData.data || initData);
    console.log("inserted data ", listing);
  } catch (err) {
    console.error("Error Initializing data");
  }
};
