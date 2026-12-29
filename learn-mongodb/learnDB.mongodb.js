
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
            