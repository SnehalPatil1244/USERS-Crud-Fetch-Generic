const cl = console.log;

const userForm = document.getElementById('userForm')
const emailcontrol = document.getElementById('email')
const usernamecontrol = document.getElementById('username')
const passwordcontrol = document.getElementById('password')
const firstnamecontrol = document.getElementById('firstname')
const lastnamecontrol = document.getElementById('lastname')
const citycontrol = document.getElementById('city')
const streetcontrol = document.getElementById('street')
const numbercontrol = document.getElementById('number')
const zipcodecontrol = document.getElementById('zipcode')
const latcontrol = document.getElementById('lat')
const longcontrol = document.getElementById('long')
const phonecontrol = document.getElementById('phone')
const useraddbtn = document.getElementById('useraddbtn')
const userupdatebtn = document.getElementById('userupdatebtn')
const spinner = document.getElementById('spinner')
const Usercontainer = document.getElementById('Usercontainer')


const BASE_URL = `https://fakestoreapi.com`
const USERS_URL = `https://fakestoreapi.com/users`

function snackbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })
}
let UserArr = []
function togglespinner(flag) {
    if (flag) {
        spinner.classList.remove('d-none')
    } else {
        spinner.classList.add('d-none')
    }
}

function MakeApiCall(api_url, method_name, msg_body = null) {
    msg_body = msg_body ? JSON.stringify(msg_body) : null

    return fetch(api_url, {
        method: method_name,
        body: msg_body,
        headers: {
            "content-type": "application/json",
            "auth": "Token From LS"
        }
    })
        .then(resobj => {
            return resobj.json().then(res => {
                if (!resobj.ok) {
                    let err = res.error || resobj.statusText || 'something went wrong'
                    throw new Error(err)
                }
                return res
            })
                .finally(() => {
                    togglespinner()
                })
        })
}


//read

function createusercards(arr) {
    let result = '';
    for (let i = arr.length - 1; i >= 0; i--) {
        result += `<div class="col-md-4 col-lg-3 mb-4" id="${arr[i].id}">
    <div class="card h-100 shadow-sm border-0 rounded-4">

        <!-- Card Body -->
        <div class="card-body d-flex flex-column">
            <h5 class="fw-bold">${arr[i].username}</h5>
            <p class="text-muted small">${arr[i].email}</p>
            <div class="mt-auto">
                <small class="text-secondary">User ID: ${arr[i].id}</small>
            </div>
        </div>
        <div class="card-footer d-flex justify-content-between">
           <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
         <button  onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Delete</button>
        </div>

    </div>
</div>`

    }
    Usercontainer.innerHTML = result;
}
MakeApiCall(USERS_URL, "GET")
    .then(res => {
        UserArr = res
        createusercards(UserArr)

    })
    .catch(err => {
        cl(err)
    })


//create

function onusersubmit(eve) {
    eve.preventDefault()
    let user_obj = {
        email: emailcontrol.value,
        username: usernamecontrol.value,
        password: passwordcontrol.value,
        name: {
            firstname: firstnamecontrol.value,
            lastname: lastnamecontrol.value
        },
        address: {
            city: citycontrol.value,
            street: streetcontrol.value,
            number: numbercontrol.value,
            zipcode: zipcodecontrol.value,
            geoloca: "40.7128",
            long: "-74.0060"
        },
        phone: phonecontrol.value

    }
    MakeApiCall(`${USERS_URL}`, "POST", user_obj)
        .then(res => {
            cl(res)
            userForm.reset()
            let col = document.createElement('div')
            col.className = 'col-md-4 col-lg-3 mb-4'
            col.id = res.id
            col.innerHTML = `
    <div class="card h-100 shadow-sm border-0 rounded-4">
        <div class="card-body d-flex flex-column">
            <h5 class="fw-bold">${user_obj.username}</h5>
            <p class="text-muted small">${user_obj.email}</p>
            <div class="mt-auto">
                <small class="text-secondary">User ID: ${res.id}</small>
            </div>
        </div>
        <div class="card-footer d-flex justify-content-between">
           <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
         <button  onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Delete</button>
        </div>

    </div>`
            Usercontainer.prepend(col)
            snackbar(`The New Users With Id ${res.id} Is Added Successfully !!`, 'success')
        })
        .catch(err => {
            cl(err)
        })
}

function onEdit(ele) {
    let EDIT_ID = ele.closest('.col-md-4').id
    localStorage.setItem('EDIT_ID', EDIT_ID)
    let EDIT_URL = `${USERS_URL}/${EDIT_ID}`

    MakeApiCall(EDIT_URL, "GET")
        .then(res => {
            emailcontrol.value = res.email
            usernamecontrol.value = res.username
            passwordcontrol.value = res.password
            firstnamecontrol.value = res.name.firstname
            lastnamecontrol.value = res.name.lastname
            citycontrol.value = res.address.city
            streetcontrol.value = res.address.street
            numbercontrol.value = res.address.number
            zipcodecontrol.value = res.address.zipcode
            phonecontrol.value = res.phone

            Updateprobtn.classList.remove('d-none')
            addprobtn.classList.add('d-none')
        })
        .catch(err => {
            cl(err)
        })
}
function onuserupdate() {
    let UPDATE_ID = localStorage.getItem('EDIT_ID')
    let UPDATED_URL = `${USERS_URL}/${UPDATE_ID}`
    let UPDATED_OBJ = {
        email: emailcontrol.value,
        username: usernamecontrol.value,
        password: passwordcontrol.value,
        name: {
            firstname: firstnamecontrol.value,
            lastname: lastnamecontrol.value
        },
        address: {
            city: citycontrol.value,
            street: streetcontrol.value,
            number: numbercontrol.value,
            zipcode: zipcodecontrol.value,
            geoloca: "40.7128",
            long: "-74.0060"
        },
        phone: phonecontrol.value

    }

    MakeApiCall(UPDATED_URL, "PATCH", UPDATED_OBJ)
        .then(res => {
            userForm.reset()
            let col = document.getElementById(UPDATE_ID)
            col.innerHTML =
                col.innerHTML = `

                    <div class="card h-100 shadow-sm border-0 rounded-4">
                        <div class="card-body d-flex flex-column">
                            <h5 class="fw-bold">${res.username}</h5>
                            <p class="text-muted small">${res.email}</p>
                            <div class="mt-auto">
                                <small class="text-secondary">User ID: ${res.id}</small>
                            </div>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                        <button  onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Delete</button>
                        </div>

                    </div>`

                    Updateprobtn.classList.add('d-none')
                    addprobtn.classList.remove('d-none')
                    snackbar(`The New Users with id ${res.id} is Updated Successfully !!! `, 'success')
        })
        .catch(err =>{
            cl(err)
        })
}


function onRemove(ele){
    let REMOVE_ID = ele.closest('.col-md-4').id
    let REMOVE_URL = `${USERS_URL}/${REMOVE_ID}`

     Swal.fire({
        title: "Do you want to remove this?",
        showCancelButton: true,
        confirmButtonText: "REMOVE",
    }).then((result) => {
        if (result.isConfirmed) {

            MakeApiCall(REMOVE_URL, "DELETE")
                .then(res => {
                    ele.closest('.col-md-4').remove()
                    snackbar(`the Users with id ${REMOVE_ID} is removed successfully !!!`, 'success')
                })
                .catch(err => {
                    cl(err)
                })
        }

    });
}





userForm.addEventListener('submit', onusersubmit)
Updateprobtn.addEventListener('click', onuserupdate)

