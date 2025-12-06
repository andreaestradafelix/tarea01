
const oneDirection = {
  nombre: "One Direction",

  // Arreglo de objetos (cada miembro)
  miembros: [
    { nombre: "Harry", edad: 30, rol: "Vocalista" },
    { nombre: "Louis", edad: 32, rol: "Vocalista" },
    { nombre: "Niall", edad: 31, rol: "Vocalista" },
    { nombre: "Liam", edad: 31, rol: "Vocalista" },
    { nombre: "Zayn", edad: 32, rol: "Vocalista" } //te extraño Zayn :(
  ],

  // --- MÉTODO: Agregar miembro ---
  agregarMiembro(miembroNuevo) {
    this.miembros.push(miembroNuevo);
    console.log(`✔ Miembro agregado: ${miembroNuevo.nombre}`);
  },

  // --- MÉTODO: Eliminar por nombre ---
  eliminarMiembro(nombre) {
    const antes = this.miembros.length;

    // Filtramos al que queremos eliminar
    this.miembros = this.miembros.filter(m => m.nombre !== nombre);

    const despues = this.miembros.length;

    if (antes === despues) {
      console.log(`⚠ No se encontró a ${nombre}.`);
    } else {
      console.log(`❌ Miembro eliminado: ${nombre}`);
    }
  },

  // --- MÉTODO: Editar miembro ---
  editarMiembro(nombre, nuevosDatos) {
    let encontrado = false;

    this.miembros = this.miembros.map(miembro => {
      if (miembro.nombre === nombre) {
        encontrado = true;
        return { ...miembro, ...nuevosDatos }; // mezcla de datos
      }
      return miembro;
    });

    encontrado
      ? console.log(`✏ Miembro editado: ${nombre}`)
      : console.log(`⚠ No se encontró a ${nombre} para editar`);
  },

  // --- MÉTODO: Recorrer y mostrar ---
  mostrarMiembros() {
    console.log(`🎶 Miembros actuales de ${this.nombre}:`);
    this.miembros.forEach((m, i) => {
      console.log(` ${i + 1}. ${m.nombre} (${m.edad} años) - ${m.rol}`);
    });
  }
};
