import React, { useEffect, useState } from "react";
import { Button, Form, FormGroup, Label, Input, Row, Col } from "reactstrap";
import { createUsuario, updateUsuario, getDepartamentos, getRoles } from "../services/api";

export const UsuarioForm = ({ onGuardar, usuarioEditando, onCancelar }) => {
    const [formData, setFormData] = useState({
        nombre: "",
        apellidopaterno: "",
        apellidomaterno: "",
        correo: "",
        iddepartamento: "",
        idrol: "",
    });

    const [departamentos, setDepartamentos] = useState([]);
    const [roles, setRoles] = useState([]);

    useEffect(() => {
        cargarCatalogos();
    }, []);

    useEffect(() => {
        if (usuarioEditando) {
            setFormData({
                nombre: usuarioEditando.nombre || "",
                apellidopaterno: usuarioEditando.apellidopaterno || "",
                apellidomaterno: usuarioEditando.apellidomaterno || "",
                correo: usuarioEditando.correo || "",
                iddepartamento: usuarioEditando.iddepartamento || "",
                idrol: usuarioEditando.idrol || "",
            });
        } else {
            limpiarFormulario();
        }
    }, [usuarioEditando]);

    const cargarCatalogos = async () => {
        try {
            const [resDepartamentos, resRoles] = await Promise.all([
                getDepartamentos(),
                getRoles(),
            ]);

            setDepartamentos(resDepartamentos.data);
            setRoles(resRoles.data);
        } catch (error) {
            console.error("Error al cargar departamentos:", error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const limpiarFormulario = () => {
        setFormData({
            nombre: "",
            apellidopaterno: "",
            apellidomaterno: "",
            correo: "",
            iddepartamento: "",
            idrol: "",
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            ...formData,
            iddepartamento: parseInt(formData.iddepartamento),
            idrol: parseInt(formData.idrol),
        };

        try {
            if (usuarioEditando) {
                await updateUsuario(usuarioEditando.idusuario, payload);
            } else {
                await createUsuario(payload);
            }

            limpiarFormulario();
            onGuardar();
        } catch (error) {
            console.error("Error al guardar usuario:", error);
            alert("No se pudo guardar el usuario");
        }
    };

    return (
        <Form onSubmit={handleSubmit}>
            <Row>
                <Col md={6}>
                    <FormGroup>
                        <Label>Nombre</Label>
                        <Input type="text" name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            required
                        />
                    </FormGroup>
                </Col>

                <Col md={6}>
                    <FormGroup>
                        <Label>Correo</Label>
                        <Input type="email" name="correo"
                            value={formData.correo}
                            onChange={handleChange}
                            required
                        />
                    </FormGroup>
                </Col>
            </Row>

            <Row>
                <Col md={6}>
                    <FormGroup>
                        <Label>Apellido paterno</Label>
                        <Input type="text" name="apellidopaterno"
                            value={formData.apellidopaterno}
                            onChange={handleChange}
                            required
                        />
                    </FormGroup>
                </Col>

                <Col md={6}>
                    <FormGroup>
                        <Label>Apellido materno</Label>
                        <Input type="text" name="apellidomaterno"
                            value={formData.apellidomaterno}
                            onChange={handleChange}
                        />
                    </FormGroup>
                </Col>
            </Row>

            <Row>
                <Col md={6}>
                    <FormGroup>
                        <Label>Departamento</Label>
                        <Input type="select" name="iddepartamento"
                            value={formData.iddepartamento}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Selecciona un departamento</option>
                            {departamentos.map((departamento) => (
                                <option
                                    key={departamento.iddepartamento}
                                    value={departamento.iddepartamento}
                                >
                                    {departamento.nombre}
                                </option>
                            ))}
                        </Input>
                    </FormGroup>
                </Col>

                <Col md={6}>
                    <FormGroup>
                        <Label>Rol</Label>
                        <Input type="select" name="idrol"
                            value={formData.idrol}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Selecciona un rol</option>
                            {roles.map((rol) => (
                                <option key={rol.idrol} value={rol.idrol}>
                                    {rol.nombrerol}
                                </option>
                            ))}
                        </Input>
                    </FormGroup>
                </Col>
            </Row>

            <Button color="primary" type="submit" className="me-2">
                {usuarioEditando ? "Actualizar usuario" : "Crear usuario"}
            </Button>

            {usuarioEditando && (
                <Button color="secondary" type="button" onClick={onCancelar}>
                    Cancelar
                </Button>
            )}
        </Form>
    );
};