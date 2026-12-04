const equipmentAddForm = document.getElementById('equipment-add-form')
const equipmentAddInput = document.getElementById('equipment-add')
const equipmentDropDown = document.getElementById('equipment-dropdown')
const equipmentList = document.getElementById('equipment-list')


const loadEquipment = async () =>{ 

      const toggleEquipment =  async(id) =>{ 
            console.log(id)
            try{ 
                  const res = await fetch(`/api/inventory/${id}`, {
                        method: 'PATCH',
                  })
                  if(!res.ok){ 
                        alert('could not save changes')
                        return
                  }
                  
                  const updatedItem = await res.json()
                  const localItem = equipment.find(item => item.equipmentId === updatedItem.equipmentId)

                  localItem.equipmentStatus = updatedItem.equipmentStatus

                  filter()
                  console.log(updatedItem.equipmentId, updatedItem.equipmentStatus)

            }catch(err){ 
                  console.error(err)
            }
      }

      const res = await fetch('/api/inventory')
      const equipment = await res.json()
      renderEquipment(equipment, toggleEquipment)



      //on submit adds our new item
      equipmentAddForm.addEventListener('submit', async(event)=>{ 
      event.preventDefault()
      const name = equipmentAddInput.value.trim()
      if(!name) return
  
      try{ 
            const res = await fetch('/api/inventory',{ 
                  method: 'POST',
                  headers: {'Content-Type': 'application/json'},
                  body: JSON.stringify({name})
            })
            if(!res.ok){ 
                  alert('could not create new item')
                  return
            }
            const newItem = await res.json()

            equipment.push(newItem)
            filter()
            
            
            console.log(newItem)

      }catch(err){ 
            console.error(err)
            return
      }
      
      })

      // filters by comparing dropdown value to preset values and rerenders 
      const dropDown = document.getElementById('equipment-dropdown')
      const filter = () =>{ 
            const dropDownValue = dropDown.value
            equipmentList.replaceChildren()
            if(dropDownValue === 'all-equipment'){ 
                  renderEquipment(equipment ,toggleEquipment)
                  return
            }
            const filterDropDown = equipment.filter(item => item.equipmentStatus === dropDownValue)
            renderEquipment(filterDropDown, toggleEquipment)
      }
      dropDown.addEventListener('change', filter, toggleEquipment)



}


// appends array items into equipment cards
const renderEquipment = (equipmentToRender, onToggle) =>{ 

      for(const item of equipmentToRender){ 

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
            cardButton.addEventListener('click' , () => onToggle(item.equipmentId))


            cardButton.textContent = item.equipmentStatus === 'checked-out' ? cardButton.textContent = 'Return' : cardButton.textContent = 'Check out'
            cardButton.className = item.equipmentStatus === 'checked-out' ? cardButton.className = 'justify-self-start bg-[#daf3df] text-black p-2 w-30 hover:bg-[#b6dfbf]' : cardButton.className = 'justify-self-start bg-[#494fc1] text-white p-2 w-30 hover:bg-[#373c99]'

            card.append(cardId, cardName, cardStatus, cardButton)
            
            equipmentList.append(card)

           

      }
      

}






loadEquipment()