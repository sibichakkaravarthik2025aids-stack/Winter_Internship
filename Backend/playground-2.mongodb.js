
use("Students");

db.createCollection("MyStudents");

db.MyStudents.insertOne({
    name: "Sibi",
    department: "AIDS",
    college: "Sri Eshwar"
});

db.MyStudents.find();
