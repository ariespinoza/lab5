import React from "react";
import { Button } from "reactstrap";

export const UsuarioItem = ({ usuario, onEditar, onEliminar }) => {
    return (
        <tr>
            <td>{usuario.idusuario}</td>
            <td>{usuario.nombre}</td>
            <td>{usuario.apellidopaterno}</td>
            <td>{usuario.apellidomaterno}</td>
            <td>{usuario.correo}</td>
            <td>{usuario.departamento}</td>
            <td>{usuario.rol}</td>
            <td>
                <Button color="warning" size="sm" className="me-2"
                    onClick={() => onEditar(usuario)}
                >
                    Editar
                </Button>
                <Button color="danger" size="sm"
                    onClick={() => onEliminar(usuario.idusuario)}
                >
                    Eliminar
                </Button>
            </td>
        </tr>
    );
};