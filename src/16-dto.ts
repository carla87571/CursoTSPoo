/*
DTO — Explicación simple
Imagina que tienes un formulario de registro en una web. 
El usuario rellena nombre y email. Pero en la base de datos,
 el usuario también tiene id, fechaRegistro, activo, etc. 
 .El DTO es exactamente ese formulario — solo los datos que 
 el usuario envía, nada más.


 Regla de oro: La entidad modela cómo se guarda el dato. 
 El DTO modela cómo se recibe o se envía. Son dos cosas 
 distintas aunque compartan campos.
*/

// La entidad completa (lo que vive en la BD)
interface Usuario {
  id: number;          // ← lo genera el sistema
  nombre: string;
  email: string;
  fechaRegistro: Date; // ← lo genera el sistema
}

// El DTO (lo que envía el usuario al crear)
interface CrearUsuarioDto {
  nombre: string;
  email: string;
  // ❌ sin 'id' — el usuario no elige su propio id
  // ❌ sin 'fechaRegistro' — lo pone el sistema
}

function registrar(dto: CrearUsuarioDto): Usuario {
  return {
    id: Math.random(),        // sistema
    fechaRegistro: new Date(), // sistema
    nombre: dto.nombre,        // usuario
    email: dto.email,          // usuario
  };
}

// Uso:
registrar({ nombre: 'Carla', email: 'carla@mail.com' });

/*
¿Existe en Java? Sí, y es muy común
En Java el patrón DTO existe exactamente igual,
 solo que se implementa con clases en lugar de interfaces:


// DTO en Java
public class CrearUsuarioDto {
    private String nombre;
    private String email;

    // constructor
    public CrearUsuarioDto(String nombre, String email) {
        this.nombre = nombre;
        this.email = email;
    }

    // getters
    public String getNombre() { return nombre; }
    public String getEmail()  { return email; }
}

// Entidad completa
public class Usuario {
    private Long id;
    private String nombre;
    private String email;
    private LocalDate fechaRegistro;
    // ...
} 

Con frameworks modernos de Java como Spring Boot, los DTOs se usan 
constantemente — el endpoint recibe el DTO y el servicio lo convierte 
a entidad:




@PostMapping("/usuarios")
public Usuario crear(@RequestBody CrearUsuarioDto dto) {
    return usuarioService.crear(dto);
}

*/