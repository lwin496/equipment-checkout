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

const loadEquipment = async () =>{ 
      const res = await fetch('/api/inventory')
      const equipment = await response.json()

}


const renderEquipment = (equipmentToRender, equipmentDelete) =>{ 

      for(item of equipmentToRender){ 

            const cardContainer = document.createElement('div')
            cardContainer.className = 'grid grid-cols-[2fr_3fr_2fr_2fr] items-center border-b border-l border-r border-gray-300 px-3 py-2'

            const cardId = document.createElement('p')
            cardId.textContent = item.equipmentId

            const cardName = document.createElement('p')
            cardName.textContent = item.equipmentName

            const cardStatus = document.createElement('p')
            cardStatus.textContent = item.equipmentStatus
            
            const cardButton = document.createElement('button')

            cardButton.textContent = item.equipmentStatus === 'checked-out' ? cardButton.textContent = 'Return' : cardButton.textContent = 'Check out'
            cardButton.className = item.equipmentStatus === 'checked-out' ? cardButton.className = 'justify-self-start bg-[#daf3df] text-black p-2 w-30 hover:bg-[#b6dfbf]' : cardButton.className = 'justify-self-start bg-[#494fc1] text-white p-2 w-30 hover:bg-[#373c99]'

            
            
      
            

            
      }


}








app.get('/', (req, res) =>{ 
      res.send('app running')
})

app.listen(3000, () =>{ 
      console.log(`server is running on port 3000`)
})