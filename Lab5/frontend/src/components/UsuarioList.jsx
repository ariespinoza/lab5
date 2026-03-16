import React from "react";
import { Table } from "reactstrap";
import { UsuarioItem } from "./UsuarioItem";

export const UsuarioList = ({ usuarios, onEditar, onEliminar }) => {
    return (
        <Table bordered hover responsive>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Apellido paterno</th>
                    <th>Apellido materno</th>
                    <th>Correo</th>
                    <th>Departamento</th>
                    <th>Rol</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {usuarios.length > 0 ? (
                    usuarios.map((usuario) => (
                        <UsuarioItem
                            key={usuario.idusuario}
                            usuario={usuario}
                            onEditar={onEditar}
                            onEliminar={onEliminar}
                        />
                    ))
                ) : (
                    <tr>
                        <td colSpan="8" className="text-center">
                            No hay usuarios registrados
                        </td>
                    </tr>
                )}
            </tbody>
        </Table>
    );
};