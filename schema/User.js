const mongoose = require("mongoose")

// Create a schema

const addressSchema = new mongoose.Schema({
   height: Number,
   weight: Number
})

const userSchema = new mongoose.Schema({
   name: String,
   age: {
      type: Number,
      min: 1,
      max: 100,
      // for custom validations
      validate: {
         // if this condition fail it throws an error
         validator: v => v == 18,
         // props is an object that contains the value
         message: props => `${props.value} is not equal to 18!`
      }
   },
   email: {
      type: String,
      minLength: 10,
      required: true,
      lowercase: true,
      // uppercase: true
   },
   createdAt: {
      type: Date,
      // with immutable this document can't be changes at all
      immutable: true,
      // default check if Date has value. If not it runs the default function
      default: () => Date.now()
   },
   updatedAt: {
      type: Date,
      default: () => Date.now()
   },
   address: mongoose.SchemaTypes.ObjectId,
   skills: [String],
   visualParams: addressSchema
   // visualParams: {
   //    height: Number,
   //    weight: Number
   // }
})

// This defines instance methods for documents created from that schema
// sayHello() is available on every document of User model
userSchema.methods.sayHello = function () {
   console.log(`Hello. My name is ${this.name}`)
}

// Static methods
userSchema.statics.findByEmail = function (email) {
   return this.findOne({ email: email })
}

// A virtual is a property that doesn’t get stored in MongoDB
// This creates a virtual property named namedEmail that exists on every User document.
// It's like helper function for a developer
userSchema.virtual("namedEmail").get(function () {
   return `${this.name} <${this.email}>`
})

// middleware in mongoose
// This function will run automatically every time a document is about to be saved to the database
userSchema.pre("save", function (next) {
   this.updatedAt = Date.now()
   next()
})


userSchema.methods.sayBye = function () {
   console.log(`Bye. See you soon`)
}

// This will run after the document will be saved in the DB
userSchema.post("save", function () {
   this.sayBye()
})

// Create the model
module.exports = mongoose.model("User", userSchema)