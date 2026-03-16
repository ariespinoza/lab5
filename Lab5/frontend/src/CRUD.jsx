import React, { useEffect, useState } from "react";
import { Container, Card, CardBody, CardHeader } from "reactstrap";
import { getUsuarios, deleteUsuario } from "./services/api";
import { UsuarioList } from "./components/UsuarioList";
import { UsuarioForm } from "./components/UsuarioForm";

function CRUD() {
    const [usuarios, setUsuarios] = useState([]);
    const [usuarioEditando, setUsuarioEditando] = useState(null);

    useEffect(() => {
        cargarUsuarios();
    }, []);

    const cargarUsuarios = async () => {
        try {
            const response = await getUsuarios();
            setUsuarios(response.data);
        } catch (error) {
            console.error("Error al cargar usuarios:", error);
        }
    };

    const handleGuardar = () => {
        setUsuarioEditando(null);
        cargarUsuarios();
    };

    const handleEditar = (usuario) => {
        setUsuarioEditando(usuario);
    };

    const handleCancelar = () => {
        setUsuarioEditando(null);
    };

    const handleEliminar = async (id) => {

        try {
            await deleteUsuario(id);
            cargarUsuarios();
        } catch (error) {
            console.error("Error al eliminar usuario:", error);
            alert("No se pudo eliminar el usuario");
        }
    };

    return (
        <Container className="mt-4 mb-5">
            <h1 className="text-center mb-4">CRUD de Usuarios Reto</h1>

            <Card className="mb-4 shadow-sm">
                <CardHeader>
                    <h4 className="mb-0">
                        {usuarioEditando ? "Editar usuario" : "Registrar usuario"}
                    </h4>
                </CardHeader>
                <CardBody>
                    <UsuarioForm
                        onGuardar={handleGuardar}
                        usuarioEditando={usuarioEditando}
                        onCancelar={handleCancelar}
                    />
                </CardBody>
            </Card>

            <Card className="shadow-sm">
                <CardHeader>
                    <h4 className="mb-0">Listado de usuarios</h4>
                </CardHeader>
                <CardBody>
                    <UsuarioList
                        usuarios={usuarios}
                        onEditar={handleEditar}
                        onEliminar={handleEliminar}
                    />
                </CardBody>
            </Card>
        </Container>
    );
}

export default CRUD;