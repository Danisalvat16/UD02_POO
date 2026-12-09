class Convenio{
    constructor(fecha_inicio,fecha_fin,alumnos,num_horas){
        this.fecha_inicio=fecha_inicio;
        this.fecha_fin=fecha_fin;
        this.alumnos=alumnos;
        this.num_horas=num_horas;
    }
    num_sesiones(){
        const inicio = new Date(this.fecha_inicio);
        const fin = new Date(this.fecha_fin);
        let sesiones=0;
        let findes=0;
        while(inicio <= fin){
            sesiones+=1;
            if(this.es_finde(inicio)){
                findes+=1;
            }
            inicio.setDate(inicio.getDate()+1)
        }
        return sesiones-findes;
    }

    es_finde(fechap){
        const fecha = new Date(fechap);
        return (fecha.getDate()==0||fecha.getDate()==6);
    }

}