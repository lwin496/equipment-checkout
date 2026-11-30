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

app.listen(3000, () =>{ 
      console.log(`server is running on port 3000`)
})