import express from 'express'; 

const app = express()


app.use(express.static('public'))

const equipment = [
      { equipmentId: 1001, equipmentName: 'RouterX123', equipmentStatus: 'checked-out' },
      { equipmentId: 1002, equipmentName: 'RouterX124', equipmentStatus: 'checked-in' },
      { equipmentId: 1003, equipmentName: 'Dell Latitude 5420', equipmentStatus: 'checked-in' },
      { equipmentId: 1004, equipmentName: 'Epson Projector', equipmentStatus: 'checked-out' },
      { equipmentId: 1005, equipmentName: 'Logitech Webcam', equipmentStatus: 'checked-in' },
      { equipmentId: 1006, equipmentName: 'USB-C Dock', equipmentStatus: 'checked-out' }
]



app.get('/api/inventory', (req, res) =>{ 
      res.json(equipment)
})


app.get('/', (req, res) =>{ 
      res.send('app running')
})

let newID = Math.max(0, ...equipment.map(item => item.equipmentId)) + 1
// console.log('Existing IDs:', equipment.map(item => item.equipmentId))
// console.log('Starting newID:', newID)

app.use(express.json())
app.post('/api/inventory', (req, res) =>{ 
      const {name} = req.body
      const item = { 
            equipmentId: newID++, 
            equipmentName: name,
            equipmentStatus: 'checked-in'

      }
      equipment.push(item)
      res.status(201).json(item)
})


app.delete('/api/inventory/:id', (req,res) =>{ 
      const index = equipment.findIndex(item => String(item.equipmentId) === req.params.id)
      if(index === -1){ 
            return res.status(404).json({error: 'equipment not found'})
      }
      equipment.splice(index ,1)
      res.sendStatus(204)
})

app.patch('/api/inventory/:id', (req, res)=>{ 
      const index = equipment.findIndex(item => String(item.equipmentId) === req.params.id)
      if(index === -1){ 
            return res.status(404).json({error: 'equipment not found'})
      }
      const item = equipment[index]

      if(item.equipmentStatus === 'checked-in'){ 
            item.equipmentStatus = 'checked-out'
      }else { 
            item.equipmentStatus = 'checked-in'
      }
      return res.json(item)
})





app.listen(3000, () =>{ 
      console.log(`server is running on port 3000`)
})

