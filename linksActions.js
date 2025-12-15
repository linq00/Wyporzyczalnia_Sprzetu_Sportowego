let selectKategoriaNarciarstwoSnowboardId = document.getElementById("KategoriaNarciarstwoSnowboardId");
selectKategoriaNarciarstwoSnowboardId.addEventListener("change",function(){
    if(this.value){
        let link = document.createElement("a");
        link.href = this.value;
        link.click();
    }
});


let selectkategoriaLyzwiarstwoId = document.getElementById("selectkategoriaLyzwiarstwoId");
selectkategoriaLyzwiarstwoId.addEventListener("change",function(){
    if(this.value){
        let link = document.createElement("a");
        link.href = this.value;
        link.click();
    }
});
