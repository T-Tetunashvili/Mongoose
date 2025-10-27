// Connect mongoose to a DB
const mongoose = require("mongoose")

// MongoDB hierarchy: MongoDB Server > DBs > Collections > Documents

// Mongoose automatically performs type casting (a built-in feature).
// Disable automatic type casting for all types
mongoose.Schema.Types.String.cast(false)
mongoose.Schema.Types.Number.cast(false)
// I commented this out cause Date.now() returns time in milliseconds
// mongoose.Schema.Types.Date.cast(false)
mongoose.Schema.Types.Boolean.cast(false)
mongoose.Schema.Types.ObjectId.cast(false)

// Import User model
const User = require("./schema/User")

// Open MongoDB Compass, add new connection and copy connection string and add
// database name
const connectDB = async () => {
   try {
      await mongoose.connect("mongodb://localhost:27017/appdb")
      console.log("connected")
   } catch (e) {
      console.error(e.message)
   }
}

connectDB()

// Three main concepts in mongoose
// 1. Schema (A Schema defines the structure of your MongoDB documents)
// 2. Model (The actual object used to interact with the collection)
// 3. Query (A Query is what you use to actually get or modify data.)

const run = async () => {
   // const user = new User({ name: "Tazo", age: 18 })
   // await user.save()
   // console.log(user)

   // Query methods are changeing data in the DB but aren't running validations in the schema
   // Only create and save methods are running validations in the schema

   try {
      const user = await User.create({
         name: "Tazo",
         age: 18,
         email: "TetunashviliTazo23@gmail.com",
         skills: ["React", "Node.js", "Express.js"],
         visualParams: {
            height: 180,
            weight: 70
         }
      })

      await user.save()

      // called on documents
      user.sayHello()

      // called on model itself
      const staticMethod = await User.findByEmail("tetunashvilitazo23@gmail.com")
      console.log(staticMethod)

      // virtual is accessable like a normal property on the model
      console.log(user.namedEmail)

      console.log(user)
   } catch (e) {
      console.error(e.message)
   }
}

run()