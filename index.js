const express = require('express');
const app = express();
const port = 3000;
const db = require('./firebase'); // Importa la conexión a Firebase
app.use(express.json()); // se usa  JSON para leer las solicitudes entrantes
const collection = db.collection('Productos'); // se define la colección de productos

// ruta para ver los productos
app.get('/productos', async (req, res) => {
  const snapshot = await collection.get(); // se obtiene una instantánea de la colección de productos
  const productos = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
  res.json(productos); // se envía la lista de productos como respuesta en formato JSON
});



// ruta para traer un producto por id
app.get('/productos/:id', async (req, res) => {
  try { 
    const id = req.params.id; // se obtiene el ID del producto de los parámetros de la ruta
    const doc = await db.collection('Productos').doc(id).get(); // se obtiene el documento del Producto por ID
    if(!doc.exists) {
      return res.status(404).json({ message: 'Producto no encontrado' }); // se envía una respuesta de error si el producto no existe
    }
    res.json({
      id: doc.id,
      ...doc.data()
    }); // se envía el producto como respuesta en formato JSON
  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({ message: 'Error al obtener producto' }); // se envía una respuesta de error en caso de fallo
  }
});




app.get('/', (req, res) => {
  res.send('¡Servidor Node.js funcionando!');
});

// ruta para agregar un nuevo producto
app.post('/productos', async (req, res) => {
  try {
    const { nombre, precio, categoria, stock } = req.body;
    const docRef = await db.collection('Productos').add({
      nombre,
      precio,
      categoria,
      stock,
      fecha: new Date() // se agrega la fecha del servidor
    }); // se agrega un nuevo producto a la colección
    res.json({
      message: 'Producto agregado exitosamente',
      id: docRef.id
    }); // se envía la respuesta con el ID del nuevo producto
  } catch (error) {
    console.error('Error al agregar producto:', error);
    res.status(500).json({ message: 'Error al agregar producto' }); // se envía una respuesta de error en caso de fallo
  }
});


app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});

app.delete('/productos/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const docRef = db.collection('Productos').doc(id);
        const doc = await docRef.get();
        if (!doc.exists) {
            return res.status(404).json({
                message: 'Producto no encontrado'
            });
        }
        await docRef.delete();
        res.json({
            message: 'Producto eliminado con exito'
        });
    } catch (error) {
        console.error('Error al eliminar producto:', error);
        res.status(500).json({
            message: 'Error al eliminar producto'
        });
    }
});

//Ver todas las ventas
app.get('/ventas', async (req, res) => {
    const snapshot = await db.collection('Ventas').get();
    const ventas = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));
    res.json(ventas);
});


//Ver una venta
app.get('/ventas/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const doc = await db.collection('Ventas').doc(id).get();
        if(!doc.exists) {
            return res.status(404).json({message : 'Venta no encontrada'});
        }
        res.json ({
            id: doc.id,
            ...doc.data()
        });
        } catch (error) {
            console.error('Error al obtener venta:', error);
            res.status(500).json({message: 'Error al obtener venta'});
        }
});


//Agregar venta
app.post('/ventas', async (req, res) => {
    try {
        const docRef = await db.collection('Ventas').add({
            fecha: new Date()
        });
        res.json({
            message: 'Venta agregada exitosamente',
            id: docRef.id
        });
    }
    catch (error) {
        console.error('Error al agregar venta:', error);
        res.status(500).json({message: 'Error al agregar venta'});
    }
});


//Eliminar venta
app.delete('/ventas/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const docRef = db.collection('Ventas').doc(id);
        const doc = await docRef.get();
        if (!doc.exists) {
            return res.status(404).json({
                message: 'Venta no encontrada'
            });
        }
        await docRef.delete();
        res.json({
            message: 'Venta eliminada exitosamente'
        });
    } catch (error) {
        console.error('Error al eliminar venta:', error);
        res.status(500).json({
            message: 'Error al eliminar venta'
        });
    }
});

