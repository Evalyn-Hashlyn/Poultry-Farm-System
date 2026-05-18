const socket = io();

socket.on('receiveMessage', msg=>{
    const p=document.createElement('p');
    p.textContent=msg;
    document.getElementById('messages').appendChild(p);
});

socket.on('alert', msg=>{
    alert(msg);
});

function send(){
    const msg=document.getElementById('msg').value;
    socket.emit('sendMessage', msg);
}

async function loadData(){
    let res=await fetch('/api/eggs');
    let data=await res.json();

    new Chart(document.getElementById('chart'),{
        type:'line',
        data:{
            labels:data.map(d=>new Date(d.date).toLocaleDateString()),
            datasets:[{label:'Egg Production',data:data.map(d=>d.quantity)}]
        }
    });
}

loadData();