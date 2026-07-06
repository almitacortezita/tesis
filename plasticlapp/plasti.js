function igoogle_maps(){
    var coord = {lat:-34.464355 ,lng:-58.770576};
    var map = new google.maps.map(document.getElementById('map'),{
        zoom: 10,
        center: coord
    });

    var marker = new google.maps.Marker({
          position: coord,
            map: map
             });
}
console.log(igoogle_maps)