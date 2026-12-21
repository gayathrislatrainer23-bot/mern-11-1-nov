const eventEmitter = require('events')

       const emmitter    = new eventEmitter()

emmitter.on('greet',()=>{
    console.log('hello, Good morning')
    console.log('hello, Good morning')
    console.log('hello, Good morning')
    console.log('hello, Good morning')
    let x = 5

  
    // if(x===5){  
    //     emmitter.removeListener('remove',greet)
    // }
        console.log('hello, Good night')
    console.log('hello, Good night')
 })    
 
   emmitter.emit('greet')
//  emmitter.removeListener('greet',)