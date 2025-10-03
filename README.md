PASO 1: En el panel de firebase vamos a tener que activar en compilacion / firestore firebase / le damos en crear base de datos / edicion standar / comenzar en modo de prueba
PASO 2: Una vez haya cargado todo, nos vamos a donde dice [REGLAS] y tiene que quedar asi allow read, write: if true; y le das a guardar

ARCHIVOS
types / task.shcema.ts -> Vamos a tener la interface del modelo de tasks de coleccion

Hooks / useTaskActions.ts -> Vamos a tener las diferentes funcionalidades y creacion de la coleccion de Task, Vamos a leer, agregar, eliminar y actualizar.

private / Task.tsx -> Vamos a tener un suspende nos trae un follback y vamos a tener todas las tareas a traves de un componente

Components / TaskList.tsx -> Vamos a tener un boton que es agregar tarea que me trae un componente modal con un formulario traigo las task a traves de useTaskActions recorro las tareas a traves de un map.

Components / ModalTask.tsx -> Es un modal con un formulario trayendome el hook de useTaskActions de createTask

Components / TaskItem.tsx -> es el componente de las tareas donde traigo tambien el hook de useTaskActions para traer el update y eliminar las tareas.
