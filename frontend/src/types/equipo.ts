export type EquipoEstado =
  | "Activo"
  | "Pendiente_Validacion"
  | "En_Mantenimiento"
  | "Baja"
  | "Almacen";

export type EquipoTipo =
  | "Computadora"
  | "Laptop"
  | "Impresora"
  | "Servidor"
  | "Periferico"
  | "Otro";

export type EquipoCriticidad = "Baja" | "Media" | "Alta" | "Critica";

export interface Equipo {
  id: number;
  numero_serie: string;
  tipo_equipo: EquipoTipo;
  marca: string;
  modelo: string;
  fecha_adquisicion: string;
  criticidad: EquipoCriticidad;
  estado: EquipoEstado;
  dias_prediccion_falla: number | null;
  requiere_reemplazo: boolean;
  area_actual: number | null;
  registrado_por: number | null;
  creado_en: string;
  actualizado_en: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
