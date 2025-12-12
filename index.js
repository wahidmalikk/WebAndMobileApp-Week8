// index.js
const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://localhost:27017/Week8'; // database name

// 1) Connect to MongoDB
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

const db = mongoose.connection;
db.on('error', (err) => console.error('Connection error:', err));
db.once('open', () => {
  console.log('Connected to', MONGO_URI);
  runTasks();
});

// 2) Define schema and model
const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  Gender: String,
  Salary: Number
});

const Person = mongoose.model('PersonModel', PersonSchema, 'personCollection');

// 3) Tasks
async function runTasks() {
  try {
    // --- Task A: Insert single document
    const doc1 = new Person({ name: 'Jacky', age: 36, Gender: 'Male', Salary: 3456 });
    await doc1.save();
    console.log('Single document saved:', doc1);

    // --- Task B: Insert multiple documents
    const manypersons = [
      { name: 'Simon', age: 42, Gender: 'Male', Salary: 3456 },
      { name: 'Neesha', age: 23, Gender: 'Female', Salary: 1000 },
      { name: 'Mary', age: 27, Gender: 'Female', Salary: 5402 },
      { name: 'Mike', age: 40, Gender: 'Male', Salary: 4519 }
    ];
    const insertedMany = await Person.insertMany(manypersons);
    console.log('Many documents inserted count:', insertedMany.length);

    // --- Task C: Show all documents
    const allDocs = await Person.find({});
    console.log('All documents in collection:', allDocs);

    // --- Task D: Count documents
    const totalCount = await Person.countDocuments();
    console.log('Total documents count:', totalCount);

    // --- Optional: Update example (does not delete anything)
    // Uncomment the following lines if you want to update all females' Salary
    /*
    const updateResult = await Person.updateMany(
      { Gender: 'Female' },
      { $set: { Salary: 5555 } }
    );
    console.log('updateMany result:', updateResult);
    */

    // --- Optional: Delete example (does not run by default)
    // Uncomment to delete people older than 25
    /*
    const deleteResult = await Person.deleteMany({ age: { $gte: 25 } });
    console.log('deleteMany result:', deleteResult);
    */

  } catch (err) {
    console.error('Error during tasks:', err);
  } finally {
    mongoose.connection.close(false, () => {
      console.log('Connection closed.');
    });
  }
}