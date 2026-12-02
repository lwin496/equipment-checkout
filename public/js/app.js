const equipmentAddForm = document.getElementById('equipment-add-form')
const equipmentAddInput = document.getElementById('equipment-add')
const equipmentDropDown = document.getElementById('equipment-dropdown')
const equipmentList = document.getElementById('equipment-list')


const loadEquipment = async () =>{ 
      const res = await fetch('/api/inventory')
      const equipment = await res.json()
      renderEquipment(equipment)
}


const renderEquipment = (equipmentToRender) =>{ 

      for(item of equipmentToRender){ 

            const card = document.createElement('div')
            card.className = item.equipmentStatus === 'checked-out' ? card.className = 'grid grid-cols-[2fr_3fr_2fr_2fr] items-center border-b border-l border-r border-gray-300 px-3 py-2' : 'bg-[#f4f5fb] grid grid-cols-[2fr_3fr_2fr_2fr] items-center border-b border-l border-r border-gray-300 px-3 py-2'

            const cardId = document.createElement('p')
            cardId.textContent = item.equipmentId

            const cardName = document.createElement('p')
            cardName.textContent = item.equipmentName

            const cardStatus = document.createElement('p')
            cardStatus.textContent = item.equipmentStatus === 'checked-out' ? cardStatus.textContent = 'Checked out' : cardStatus.textContent = 'Available'
            cardStatus.className = item.equipmentStatus === 'checked-out' ? cardStatus.className = 'text-[#984215]' : cardStatus.className = 'text-[#226744]'
            
            const cardButton = document.createElement('button')

            cardButton.textContent = item.equipmentStatus === 'checked-out' ? cardButton.textContent = 'Return' : cardButton.textContent = 'Check out'
            cardButton.className = item.equipmentStatus === 'checked-out' ? cardButton.className = 'justify-self-start bg-[#daf3df] text-black p-2 w-30 hover:bg-[#b6dfbf]' : cardButton.className = 'justify-self-start bg-[#494fc1] text-white p-2 w-30 hover:bg-[#373c99]'

            card.append(cardId, cardName, cardStatus, cardButton)
            
            equipmentList.append(card)
      }
      


}

loadEquipment()