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

<!-- comparison operator -->
db.students.findOne({age: {$lt :25}})
db.students.findOne({age: {$lte :25}})
db.students.findOne({age: {$gt :25}})
db.students.findOne({age: {$gte :25}})
db.students.find({age: {$eq :25}})
db.students.find({age: {$ne :25}})

db.students.find({condition},{select field})
db.collections.find({
    field: {codition1,codition},
    field : {1,2}
})

find({filed1:{c1,c2},f2: {c1,c2}},{select field})

   db.students.find({
    $and : [
       { c1},{c2 },{}
    ]
   })


   db.collection.find({f:value})
   db.collection.find({f:{c1,c2},f2:...})
   db.collection.find({$and :
    [
{f:{c1,c2}},{}
    ]
   })

   update
   updateOne
   updateMany
   set
   unset
   inc