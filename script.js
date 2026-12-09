let alumno1 = new Alumno("Paco","Lopez","2000-01-01","Paco@gmail.com",9);
let alumno2 = new Alumno("Maria","Lopez","2000-01-01","Maria@gmail.com",9);
let alumno3 = new Alumno("Juan","Lopez","2000-01-01","Juan@gmail.com",9);
let alumnos=[alumno1,alumno2,alumno3];

let convenio1 = new Convenio("2000-01-01","2000-04-04",alumnos);
let convenio2 = new Convenio("2000-02-02","2000-05-05",alumnos);
let convenios=[convenio1,convenio2];

let empresa = new Empresa("ITSolutions",50,convenios)
//console.log(empresa);
console.log(empresa.listado_alumno);