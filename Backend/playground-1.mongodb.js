
use("Students");

// Create a collection
db.createCollection("MyStudents");

// Insert student details
db.MyStudents.insertOne({
    name: "Sibi",
    department: "AIDS",
    college: "Sri Eshwar",
    age: 20
});

// Display student details
db.MyStudents.find();
