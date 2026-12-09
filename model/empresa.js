class Empresa{
    constructor(nombre,num_empleados,convenios){
        this.nombre=nombre;
        this.num_empleados=num_empleados;
        this.convenios=convenios;
    }
    listado_alumno(){
        let listalumnos=[];
        for ( convenio of this.convenios){
            for (alumno of convenio.alumnos){
                listalumnos.push(alumno.nombre)
                listalumnos.push(alumno.nota_final)
            }
        }
        return alumnos
    }
    nota_media_alumnos(){
    }
    total_horas(){

    }
}