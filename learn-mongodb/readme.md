mongosh
terminal and cmd

show dbs --> all dbs list
db --> current db show
show collection ---< current db  collections
use dbName --> get into selected db
db.createcollection('collectionName')
db.students.insertOne({name: 'Kavya',age:23,city:'Chennai'})
db.students.find()
db.students.find({age: 23})
db.students.findOne()
db.students.findOne({city : 'chennai'})