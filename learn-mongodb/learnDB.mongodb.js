
// db.createCollection('teachers')

db.students.find({age: {$ne :25},city: 'chennai'})
db.students.find(
    {age:{$gte : 25},city:'chennai'}
)
db.students.find(
             {age:{$gte : 25}}, // condition
             {city:1,_id:0,name:1} // selection of field
            );

  db.students.findOne({age:
     {$gte : 23,$lte : 26}
    })
    use ("schoolDB")
db.students.find({
    age:{$gte : 25,$ne:30},city: 'selam'
            },{name: 1,_id:0})

    use ("schoolDB")
   db.students.find({
    city : {$in : ['selam','Kochi']}
   })         
   db.students.find({
    city : {$nin : ['selam','Kochi']}
   })
            
    use ("schoolDB")
   db.students.find({
    $and : [
       { age:{$gte : 25}},{ city : {$nin : ['selam','Kochi']}}
    ]
   })
       use ("schoolDB")
   db.students.find({
    $or : [
       { age:{$gte : 25}},{ city : {$nin : ['chennai']}}
    ]
   })

          use ("schoolDB")
   db.students.find({
    $nor : [
       { age:{$gte : 25}},{ city : {$nin : ['chennai']}}
    ]
   })
       use ("schoolDB")
   db.students.find({age :{$not:{$gt : 25}}})

 use ("schoolDB")
 db.students.updateMany({city: 'chennai'},{
    $set : {city : "Chennai"}
 })
 
 db.students.updateOne({_id: ObjectId('6b32056d41cd0be6172e055d')},
 { $set:{name: 'Ravi R',city: 'Tirichy'}})
 
 db.students.findOneAndUpdate({name :'Kavya'},{$set :{age: 24}})
 
 db.students.updateOne({name :'Kavya'},
    {$inc :{age: 2}})
    db.students.find()
    
    use ("schoolDB")
 db.students.updateOne({name :'Kavya'},
    {$unset :{city: ''}})
    db.students.find()