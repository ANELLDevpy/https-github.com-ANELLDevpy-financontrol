SELECT name, physical_name
FROM sys.master_files;

--crear la base de dato--
CREATE DATABASE FinanControl
ON PRIMARY (
   NAME = FinanControl_data,
   FILENAME = 'C:\Program Files\Microsoft SQL Server\MSSQL17.SQLEXPRESS\MSSQL\DATA\FinanControl.mdf',
   SIZE = 10MB,
   MAXSIZE = 100MB,
   FILEGROWTH = 5MB
)
LOG ON (
   NAME = FinanControl_log,
   FILENAME = 'C:\Program Files\Microsoft SQL Server\MSSQL17.SQLEXPRESS\MSSQL\DATA\FinanControl_log.ldf',
   SIZE = 5MB,
   MAXSIZE = 50MB,
   FILEGROWTH = 2MB
);
GO

USE FinanControl;
GO

CREATE TABLE usuarios (
    id_usuario INT IDENTITY(1,1) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) UNIQUE NOT NULL,
    contraseña VARCHAR(100) NOT NULL,
    fecha_registro DATETIME DEFAULT GETDATE()
);

CREATE TABLE roles (
    id_rol INT IDENTITY(1,1) PRIMARY KEY,
    nombre_rol VARCHAR(50) NOT NULL
);

CREATE TABLE usuario_roles (
    id_usuario INT,
    id_rol INT,
    PRIMARY KEY (id_usuario, id_rol),
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
    FOREIGN KEY (id_rol) REFERENCES roles(id_rol)
);

CREATE TABLE cuentas (
    id_cuenta INT IDENTITY(1,1) PRIMARY KEY,
    id_usuario INT,
    nombre_cuenta VARCHAR(100),
    tipo_cuenta VARCHAR(50),
    saldo DECIMAL(10,2) DEFAULT 0,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);

CREATE TABLE categorias (
    id_categoria INT IDENTITY(1,1) PRIMARY KEY,
    nombre_categoria VARCHAR(100),
    tipo VARCHAR(20) -- ingreso o gasto
);

CREATE TABLE ingresos (
    id_ingreso INT IDENTITY(1,1) PRIMARY KEY,
    id_usuario INT,
    id_categoria INT,
    monto DECIMAL(10,2),
    fecha DATE,
    descripcion VARCHAR(200),
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
    FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria)
);

CREATE TABLE gastos (
    id_gasto INT IDENTITY(1,1) PRIMARY KEY,
    id_usuario INT,
    id_categoria INT,
    monto DECIMAL(10,2),
    fecha DATE,
    descripcion VARCHAR(200),
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
    FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria)
);

CREATE TABLE presupuestos (
    id_presupuesto INT IDENTITY(1,1) PRIMARY KEY,
    id_usuario INT,
    categoria VARCHAR(100),
    monto_limite DECIMAL(10,2),
    mes INT,
    año INT,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);

CREATE TABLE metas_ahorro (
    id_meta INT IDENTITY(1,1) PRIMARY KEY,
    id_usuario INT,
    nombre_meta VARCHAR(100),
    monto_objetivo DECIMAL(10,2),
    monto_actual DECIMAL(10,2) DEFAULT 0,
    fecha_objetivo DATE,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);

CREATE TABLE auditoria (
    id_auditoria INT IDENTITY(1,1) PRIMARY KEY,
    tabla_afectada VARCHAR(50),
    accion VARCHAR(50),
    usuario VARCHAR(100),
    fecha DATETIME DEFAULT GETDATE()
);

CREATE INDEX idx_ingresos_usuario
ON ingresos(id_usuario);

CREATE INDEX idx_gastos_usuario
ON gastos(id_usuario);

--TRIGGERS--
CREATE TRIGGER trg_insert_gasto
ON gastos
AFTER INSERT
AS
BEGIN
    INSERT INTO auditoria (tabla_afectada, accion, usuario)
    SELECT 'gastos', 'INSERT', SYSTEM_USER
END;

CREATE TRIGGER trg_actualizar_saldo_gasto
ON gastos
AFTER INSERT
AS
BEGIN
    UPDATE cuentas
    SET saldo = saldo - i.monto
    FROM cuentas c
    JOIN inserted i ON c.id_usuario = i.id_usuario
END;

CREATE TRIGGER trg_actualizar_saldo_ingreso
ON ingresos
AFTER INSERT
AS
BEGIN
    UPDATE cuentas
    SET saldo = saldo + i.monto
    FROM cuentas c
    JOIN inserted i ON c.id_usuario = i.id_usuario
END;

--PROCEDIMIENTOS--
CREATE PROCEDURE sp_registrar_gasto
@id_usuario INT,
@id_categoria INT,
@monto DECIMAL(10,2),
@fecha DATE,
@descripcion VARCHAR(200)
AS
BEGIN

INSERT INTO gastos (id_usuario,id_categoria,monto,fecha,descripcion)
VALUES (@id_usuario,@id_categoria,@monto,@fecha,@descripcion)

END

EXEC sp_registrar_gasto
1,5,350,'2024-05-20','Compra supermercado';

CREATE PROCEDURE sp_registrar_ingreso
@id_usuario INT,
@id_categoria INT,
@monto DECIMAL(10,2),
@fecha DATE,
@descripcion VARCHAR(200)
AS
BEGIN

INSERT INTO ingresos (id_usuario,id_categoria,monto,fecha,descripcion)
VALUES (@id_usuario,@id_categoria,@monto,@fecha,@descripcion)

END

CREATE PROCEDURE sp_balance_usuario
@id_usuario INT
AS
BEGIN

SELECT
(SELECT SUM(monto) FROM ingresos WHERE id_usuario=@id_usuario) AS total_ingresos,
(SELECT SUM(monto) FROM gastos WHERE id_usuario=@id_usuario) AS total_gastos

END

EXEC sp_balance_usuario 1

--VISTAS--
CREATE VIEW vw_gastos_categoria
AS
SELECT
c.nombre_categoria,
SUM(g.monto) AS total_gastado
FROM gastos g
JOIN categorias c
ON g.id_categoria = c.id_categoria
GROUP BY c.nombre_categoria

SELECT * FROM vw_gastos_categoria

CREATE VIEW vw_resumen_financiero
AS
SELECT
u.nombre,
SUM(i.monto) AS total_ingresos,
SUM(g.monto) AS total_gastos
FROM usuarios u
LEFT JOIN ingresos i ON u.id_usuario = i.id_usuario
LEFT JOIN gastos g ON u.id_usuario = g.id_usuario
GROUP BY u.nombre

CREATE VIEW vw_metas_progreso
AS
SELECT
nombre_meta,
monto_objetivo,
monto_actual,
(monto_objetivo - monto_actual) AS faltante
FROM metas_ahorro

--ESPEJO--
BACKUP DATABASE FinanControl
TO DISK = 'C:\Program Files\Microsoft SQL Server\MSSQL17.SQLEXPRESS\MSSQL\Backup\FinanControl.bak'

BACKUP DATABASE FinanControl
TO DISK = 'C:\Program Files\Microsoft SQL Server\MSSQL17.SQLEXPRESS\MSSQL\Backup\FinanControl.bak'
WITH FORMAT;

RESTORE HEADERONLY
FROM DISK = 'C:\backup\FinanControl.bak'

--dato--
INSERT INTO usuarios (nombre, correo, contraseña)
VALUES
('Carlos Ramirez', 'carlos@gmail.com', '1234'),
('Ana Lopez', 'ana@gmail.com', '1234');

INSERT INTO categorias (nombre_categoria, tipo)
VALUES
('Salario', 'Ingreso'),
('Freelance', 'Ingreso'),
('Bonos', 'Ingreso'),

('Renta', 'Gasto'),
('Supermercado', 'Gasto'),
('Gasolina', 'Gasto'),
('Transporte', 'Gasto'),
('Restaurantes', 'Gasto'),
('Tarjeta de credito', 'Gasto'),
('Internet', 'Gasto'),
('Telefono', 'Gasto'),
('Streaming', 'Gasto'),
('Ropa', 'Gasto'),
('Salud', 'Gasto'),
('Entretenimiento', 'Gasto');

INSERT INTO cuentas (id_usuario, nombre_cuenta, tipo_cuenta, saldo)
VALUES
(1, 'Cuenta BBVA', 'Debito', 15000),
(1, 'Tarjeta Visa', 'Credito', -3000),
(2, 'Cuenta Santander', 'Debito', 8000),
(2, 'Tarjeta Mastercard', 'Credito', -1200);

INSERT INTO ingresos (id_usuario, id_categoria, monto, fecha, descripcion)
VALUES
(1, 1, 25000, '2024-05-01', 'Salario mensual empresa'),
(1, 2, 3500, '2024-05-10', 'Trabajo freelance pagina web'),
(2, 1, 18000, '2024-05-01', 'Salario mensual'),
(2, 3, 2000, '2024-05-15', 'Bono productividad');

INSERT INTO gastos (id_usuario, id_categoria, monto, fecha, descripcion)
VALUES
(1, 4, 7000, '2024-05-02', 'Pago de renta'),
(1, 5, 1200, '2024-05-03', 'Supermercado Walmart'),
(1, 6, 900, '2024-05-05', 'Gasolina'),
(1, 8, 450, '2024-05-07', 'Cena en restaurante'),
(1, 9, 1500, '2024-05-10', 'Pago minimo tarjeta de credito'),
(1, 10, 600, '2024-05-12', 'Pago de internet'),
(1, 11, 300, '2024-05-12', 'Plan celular'),
(1, 12, 180, '2024-05-15', 'Netflix'),
(1, 14, 500, '2024-05-18', 'Consulta medica'),

(2, 4, 5000, '2024-05-02', 'Renta departamento'),
(2, 5, 900, '2024-05-03', 'Supermercado'),
(2, 7, 300, '2024-05-05', 'Uber'),
(2, 12, 180, '2024-05-10', 'Netflix'),
(2, 13, 800, '2024-05-12', 'Compra de ropa'),
(2, 15, 400, '2024-05-15', 'Cine');

INSERT INTO presupuestos (id_usuario, categoria, monto_limite, mes, año)
VALUES
(1, 'Supermercado', 2000, 5, 2024),
(1, 'Entretenimiento', 1000, 5, 2024),
(2, 'Restaurantes', 1200, 5, 2024);

INSERT INTO metas_ahorro (id_usuario, nombre_meta, monto_objetivo, monto_actual, fecha_objetivo)
VALUES
(1, 'Viaje a Europa', 80000, 15000, '2025-12-01'),
(2, 'Comprar laptop nueva', 30000, 8000, '2025-06-01');