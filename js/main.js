var fullNameInput = document.getElementById("fullName")
var phoneNumberInput = document.getElementById("phoneNumber")
var emailAddressInput = document.getElementById("emailAddress")
var addressInput = document.getElementById("address")
var groupInput = document.getElementById("group")
var notesInput = document.getElementById("notes")
var isFavoriteInput = document.getElementById("isFavorite")
var isEmergencyInput = document.getElementById("isEmergency")
var ContactList = []
var ContactListFav = []
var ContactListEmer= []

if(localStorage.getItem("contactItem")){
    ContactList = JSON.parse(localStorage.getItem("contactItem"))
    diplayContactList();
    getEmerItem();
   getFavItem();

}



function addContact(){
   var UserContact = {
    userName : fullNameInput.value,
    userNumber : phoneNumberInput.value,
    userEmail : emailAddressInput.value,
    userAddress : addressInput.value,
    userGroup : groupInput.value,
    userNotes : notesInput.value,
    userFav : isFavoriteInput.checked,
    userEmer : isEmergencyInput.checked



   }
   ContactList.push(UserContact);
   localStorage.setItem("contactItem" ,JSON.stringify(ContactList))
   diplayContactList();
   getEmerItem()
   getFavItem()
   console.log(ContactList)
}


function diplayContactList(){
    var cartona =""
    for (var i=0 ; i<ContactList.length ; i++){
        cartona+=`
          <div class="col-md-6">

              <div class="contact-card">
                <div class="contact-header">
                  <div class="contact-avatar bg-danger">
                    AL
                  </div>
                  <div class="contact-info">
                    <h4>${ContactList[i].userName}</h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                    <i class="fas fa-phone"></i>
                    <span>${ContactList[i].userNumber}</span>
                  </div>
                  <div class="contact-detail email">
                    <i class="fas fa-envelope"></i>
                    <span>${ContactList[i].userEmail}</span>
                  </div>
                  <div class="contact-detail address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${ContactList[i].userAddress}</span>
                  </div>
                </div>
                <div class="contact-tags">
                  <span class="tag other">Other</span>
                </div>
                <div class="contact-actions">
                  <button class="contact-action call" title="Call">
                    <i class="fas fa-phone"></i>
                  </button>
                  <button class="contact-action email" title="Email">
                    <i class="fas fa-envelope"></i>
                  </button>
                  ${ContactList[i].userFav?`<button onclick= toggleFav(${i}) style="color:yellow;" class="contact-action favorite" title="Favorite">
                    <i class=" fa-solid far fa-star"></i>
                  </button>` :`<button onclick= toggleFav(${i}) class="contact-action favorite" title="Favorite">
                    <i class="far fa-star"></i>
                  </button>`}

                  

                   ${ContactList[i].userEmer?`  <button onclick="toggleEmer(${i})" style="color:red" class="contact-action emergency" title="Emergency">
                    <i class=" fa-solid far fa-heart"></i>
                  </button>` : `  <button onclick="toggleEmer(${i})" class="contact-action emergency" title="Emergency">
                    <i class="far fa-heart"></i>
                  </button>`}
                


                  <button onclick="updateContact(${i})" data-bs-toggle="modal"
            data-bs-target="#addContactModal" class="contact-action" title="Edit">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button onclick="deleteContact(${i}) " class="contact-action delete" title="Delete">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>



                  </div>
`

    }

    document.getElementById("rowData").innerHTML= cartona;
}


function getFavItem(){
    ContactListFav=[]

    var cartona = "";
    for(var i=0 ; i<ContactList.length;i++){
        if(ContactList[i].userFav){
            ContactListFav.push(ContactList[i])
        }
    }

    // hager hamdy  // --- hager hamdy 

     for(var i=0 ; i<ContactListFav.length;i++){
        cartona+=`
                <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                    SG
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${ContactListFav[i].userName}</h5>
                    <p>${ContactListFav[i].userNumber}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </button>
                </div>
`
     }
    console.log("ContactListFav" , ContactListFav)
    document.getElementById("favoritesList").innerHTML=cartona;


}
function getEmerItem(){
    ContactListEmer=[]
    

    // hager hamdy mostafa
    

    var cartona = "";
    for(var i=0 ; i<ContactList.length;i++){
        if(ContactList[i].userEmer){
             ContactListEmer.push(ContactList[i])
        }
    }
     for(var i=0 ; i<ContactListEmer.length;i++){
        cartona+=`
                <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                    SG
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${ContactListEmer[i].userName}</h5>
                    <p>${ContactListEmer[i].userNumber}</p>
                  </div>
                  <button class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                  </button>
                </div>
`
     }
    
    document.getElementById("emergencyList").innerHTML=cartona;


}
function toggleFav(index){
ContactList[index].userFav = !ContactList[index].userFav
 localStorage.setItem("contactItem" ,JSON.stringify(ContactList))
   diplayContactList();
   getFavItem()

}
function toggleEmer(index){
ContactList[index].userEmer = !ContactList[index].userEmer
 localStorage.setItem("contactItem" ,JSON.stringify(ContactList))
   diplayContactList();
   getEmerItem();
   

}

function deleteContact (index){
    ContactList.splice(index ,1)
    localStorage.setItem("contactItem" ,JSON.stringify(ContactList))
    diplayContactList();
   getEmerItem()
   getFavItem()


}





var currentIndex;
function updateContact(index){
    currentIndex = index;
    document.getElementById("updateContactBtn").classList.replace("d-none" , "d-block")
     document.getElementById("saveContactBtn").classList.replace("d-block" , "d-none")



 fullNameInput.value = ContactList[index].userName
 phoneNumberInput.value = ContactList[index].userNumber
 emailAddressInput.value = ContactList[index].userEmail
 addressInput.value = ContactList[index].userAddress
 groupInput.value = ContactList[index].userGroup
 isFavoriteInput.checked =ContactList[index].userFav
 isEmergencyInput.checked = ContactList[index].userEmer

}


function updatedItem (){
    var UserContact = {
    userName : fullNameInput.value,
    userNumber : phoneNumberInput.value,
    userEmail : emailAddressInput.value,
    userAddress : addressInput.value,
    userGroup : groupInput.value,
    userNotes : notesInput.value,
    userFav : isFavoriteInput.checked,
    userEmer : isEmergencyInput.checked



   }
   ContactList.splice(currentIndex , 1 , UserContact);

localStorage.setItem("contactItem" ,JSON.stringify(ContactList))
   diplayContactList();
   getEmerItem()
   getFavItem()

    document.getElementById("updateContactBtn").classList.replace( "d-block" ,"d-none" )
    document.getElementById("saveContactBtn").classList.replace("d-none" , "d-block" )




}
var searchInput = document.getElementById("searchInput");

function searchContact(){
    var cartona = "";

    for(var i=0 ; i <ContactList.length ; i++){

        if(ContactList[i].userName.toLowerCase().includes(searchInput.value.toLowerCase()) || ContactList[i].userNumber.includes(searchInput.value)){
            console.log("run")
            
            cartona+=`

          <div class="col-md-6">

              <div class="contact-card">
                <div class="contact-header">
                  <div class="contact-avatar bg-danger">
                    AL
                  </div>
                  <div class="contact-info">
                    <h4>${ContactList[i].userName}</h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                    <i class="fas fa-phone"></i>
                    <span>${ContactList[i].userNumber}</span>
                  </div>
                  <div class="contact-detail email">
                    <i class="fas fa-envelope"></i>
                    <span>${ContactList[i].userEmail}</span>
                  </div>
                  <div class="contact-detail address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${ContactList[i].userAddress}</span>
                  </div>
                </div>
                <div class="contact-tags">
                  <span class="tag other">Other</span>
                </div>
                <div class="contact-actions">
                  <button class="contact-action call" title="Call">
                    <i class="fas fa-phone"></i>
                  </button>
                  <button class="contact-action email" title="Email">
                    <i class="fas fa-envelope"></i>
                  </button>
                  ${ContactList[i].userFav?`<button onclick= toggleFav(${i}) style="color:yellow;" class="contact-action favorite" title="Favorite">
                    <i class=" fa-solid far fa-star"></i>
                  </button>` :`<button onclick= toggleFav(${i}) class="contact-action favorite" title="Favorite">
                    <i class="far fa-star"></i>
                  </button>`}

                  

                   ${ContactList[i].userEmer?`  <button onclick="toggleEmer(${i})" style="color:red" class="contact-action emergency" title="Emergency">
                    <i class=" fa-solid far fa-heart"></i>
                  </button>` : `  <button onclick="toggleEmer(${i})" class="contact-action emergency" title="Emergency">
                    <i class="far fa-heart"></i>
                  </button>`}
                


                  <button onclick="updateContact(${i})" data-bs-toggle="modal"
            data-bs-target="#addContactModal" class="contact-action" title="Edit">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button onclick="deleteContact(${i}) " class="contact-action delete" title="Delete">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>



                  </div>
`


        }
    }

        document.getElementById("rowData").innerHTML= cartona;

   
    

}