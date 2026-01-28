// import React, { useState } from 'react';
// import {
//   ExportAsExcel,
//   ExportAsPdf,
//   ExportAsCsv,
//   CopyToClipboard,
//   CopyTextToClipboard,
//   PrintDocument,
//   ExcelToJson
// } from "@siamf/react-export";

// // Definir el tipo para los datos
// interface DataItem {
//   Name: string;
//   Age: number;
//   CreatedBy: string;
//   Something: string;
//   "Something Else": string;
// }

// export const ReactExportComp: React.FC = () => {
//   // Datos de ejemplo
//   const [data] = useState<DataItem[]>([
//     { Name: 'Juan Pérez', Age: 28, CreatedBy: 'Admin', Something: 'Valor 1', "Something Else": 'Otro 1' },
//     { Name: 'María García', Age: 32, CreatedBy: 'User', Something: 'Valor 2', "Something Else": 'Otro 2' },
//     { Name: 'Carlos López', Age: 45, CreatedBy: 'Admin', Something: 'Valor 3', "Something Else": 'Otro 3' },
//   ]);

//   const [excelData, setExcelData] = useState<any>(null);

//   return (
//     <div style={styles.container}>
//       <h2>Sistema de Exportación de Datos</h2>
      
//       <div style={styles.grid}>
//         {/* Exportar a Excel */}
//         <div style={styles.card}>
//           <h3>Exportar a Excel</h3>
//           <ExportAsExcel
//             data={data}
//             headers={["Name", "Age", "Something"]}
//             filename="datos_exportados"
//           >
//             {(props) => (
//               <button {...props} style={styles.button}>
//                 📊 Exportar como Excel
//               </button>
//             )}
//           </ExportAsExcel>
//         </div>

//         {/* Exportar a PDF */}
//         <div style={styles.card}>
//           <h3>Exportar a PDF</h3>
//           <ExportAsPdf
//             data={data}
//             headers={["CreatedBy", "Age", "Something Else"]}
//             headerStyles={{ fillColor: "red" }}
//             title="Lista de Secciones"
//             filename="reporte"
//           >
//             {(props) => (
//               <button {...props} style={styles.button}>
//                 📄 Exportar como PDF
//               </button>
//             )}
//           </ExportAsPdf>
//         </div>

//         {/* Exportar a CSV */}
//         <div style={styles.card}>
//           <h3>Exportar a CSV</h3>
//           <ExportAsCsv
//             data={data}
//             filename="datos_csv"
//           >
//             {(props) => (
//               <button {...props} style={styles.button}>
//                 📝 Exportar como CSV
//               </button>
//             )}
//           </ExportAsCsv>
//         </div>

//         {/* Copiar tabla al portapapeles */}
//         <div style={styles.card}>
//           <h3>Copiar Tabla</h3>
//           <CopyToClipboard
//             data={data}
//             headers={["CreatedBy", "Age", "Something Else"]}
//           >
//             {(props) => (
//               <button 
//                 onClick={props.onClick}
//                 style={{...styles.button, ...(props.isCopied ? styles.copiedButton : {})}}
//               >
//                 {props.isCopied ? "✅ Copiado" : "📋 Copiar Tabla"}
//               </button>
//             )}
//           </CopyToClipboard>
//         </div>

//         {/* Copiar texto al portapapeles */}
//         <div style={styles.card}>
//           <h3>Copiar Texto</h3>
//           <CopyTextToClipboard text="Este es un texto de ejemplo para copiar">
//             {(props) => (
//               <button 
//                 onClick={props.onClick}
//                 style={{...styles.button, ...(props.isCopied ? styles.copiedButton : {})}}
//               >
//                 {props.isCopied ? "✅ Texto Copiado" : "📝 Copiar Texto"}
//               </button>
//             )}
//           </CopyTextToClipboard>
//         </div>

//         {/* Imprimir documento */}
//         <div style={styles.card}>
//           <h3>Imprimir Documento</h3>
//           <PrintDocument
//             data={data}
//             headers={["CreatedBy", "Age", "Something Else"]}
//             title="Reporte de Datos"
//           >
//             {(props) => (
//               <button {...props} style={styles.button}>
//                 🖨️ Imprimir Documento
//               </button>
//             )}
//           </PrintDocument>
//         </div>

//         {/* Convertir Excel a JSON */}
//         <div style={styles.card}>
//           <h3>Importar Excel</h3>
//           <ExcelToJson
//             onUploadSuccess={(data) => {
//               console.log('Datos importados:', data);
//               setExcelData(data);
//             }}
//             onUploadError={(error) => {
//               console.error('Error al importar:', error);
//             }}
//           >
//             {({
//               isDragging,
//               dragProps,
//               onFileUpload,
//               error,
//               data,
//               file
//             }) => (
//               <div
//                 {...dragProps}
//                 onClick={onFileUpload}
//                 style={{
//                   ...styles.uploadArea,
//                   ...(isDragging ? styles.dragging : {}),
//                   ...(error ? styles.error : {})
//                 }}
//               >
//                 {error ? (
//                   <div style={styles.errorMessage}>❌ {error}</div>
//                 ) : (
//                   <>
//                     <div style={styles.uploadIcon}>📤</div>
//                     <p>{file ? `Archivo: ${file.name}` : 'Arrastra un archivo Excel aquí o haz clic para seleccionar'}</p>
//                     <p style={styles.smallText}>Formatos soportados: .xls, .xlsx</p>
//                   </>
//                 )}
//               </div>
//             )}
//           </ExcelToJson>
          
//           {/* Mostrar datos importados */}
//           {excelData && (
//             <div style={styles.preview}>
//               <h4>Vista previa de datos:</h4>
//               <pre style={styles.jsonPreview}>
//                 {JSON.stringify(excelData.slice(0, 3), null, 2)}
//               </pre>
//               <p style={styles.smallText}>
//                 Mostrando {Math.min(3, excelData.length)} de {excelData.length} registros
//               </p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // Estilos
// const styles = {
//   container: {
//     fontFamily: 'Arial, sans-serif',
//     maxWidth: '1200px',
//     margin: '0 auto',
//     padding: '20px',
//   },
//   grid: {
//     display: 'grid',
//     gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
//     gap: '20px',
//     marginTop: '30px',
//   },
//   card: {
//     backgroundColor: '#f8f9fa',
//     padding: '20px',
//     borderRadius: '10px',
//     boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
//     border: '1px solid #e9ecef',
//   },
//   button: {
//     backgroundColor: '#007bff',
//     color: 'white',
//     border: 'none',
//     padding: '12px 20px',
//     borderRadius: '6px',
//     cursor: 'pointer',
//     fontSize: '14px',
//     fontWeight: '500',
//     width: '100%',
//     transition: 'background-color 0.2s',
//   },
//   copiedButton: {
//     backgroundColor: '#28a745',
//   },
//   uploadArea: {
//     border: '2px dashed #007bff',
//     borderRadius: '8px',
//     padding: '30px',
//     textAlign: 'center' as const,
//     cursor: 'pointer',
//     backgroundColor: 'rgba(0, 123, 255, 0.05)',
//     transition: 'all 0.3s',
//   },
//   dragging: {
//     backgroundColor: 'rgba(0, 123, 255, 0.1)',
//     borderColor: '#0056b3',
//   },
//   error: {
//     borderColor: '#dc3545',
//     backgroundColor: 'rgba(220, 53, 69, 0.05)',
//   },
//   errorMessage: {
//     color: '#dc3545',
//     fontWeight: 'bold',
//   },
//   uploadIcon: {
//     fontSize: '40px',
//     marginBottom: '10px',
//   },
//   preview: {
//     marginTop: '20px',
//     padding: '15px',
//     backgroundColor: '#e9ecef',
//     borderRadius: '6px',
//   },
//   jsonPreview: {
//     backgroundColor: '#f8f9fa',
//     padding: '10px',
//     borderRadius: '4px',
//     fontSize: '12px',
//     maxHeight: '200px',
//     overflow: 'auto',
//   },
//   smallText: {
//     fontSize: '12px',
//     color: '#6c757d',
//     marginTop: '5px',
//   },
// };


import React, { useState } from 'react';
import {
  ExportAsExcel,
  ExportAsPdf,
  ExportAsCsv,
  CopyToClipboard,
  CopyTextToClipboard,
  PrintDocument,
  ExcelToJson
} from "@siamf/react-export";

export const ReactExportComp = () => {
  // Datos de ejemplo
  const [data] = useState([
    { Name: 'Juan Pérez', Age: 28, CreatedBy: 'Admin', Something: 'Valor 1', "Something Else": 'Otro 1' },
    { Name: 'María García', Age: 32, CreatedBy: 'User', Something: 'Valor 2', "Something Else": 'Otro 2' },
    { Name: 'Carlos López', Age: 45, CreatedBy: 'Admin', Something: 'Valor 3', "Something Else": 'Otro 3' },
  ]);

  const [excelData, setExcelData] = useState(null);

  return (
    <div style={styles.container}>
      <h2>Sistema de Exportación de Datos</h2>
      
      <div style={styles.grid}>
        {/* Exportar a Excel */}
        <div style={styles.card}>
          <h3>Exportar a Excel</h3>
          <ExportAsExcel
            data={data}
            headers={["Name", "Age", "Something"]}
            filename="datos_exportados"
          >
            {(props) => (
              <button {...props} style={styles.button}>
                📊 Exportar como Excel
              </button>
            )}
          </ExportAsExcel>
        </div>

        {/* Exportar a PDF */}
        <div style={styles.card}>
          <h3>Exportar a PDF</h3>
          <ExportAsPdf
            data={data}
            headers={["CreatedBy", "Age", "Something Else"]}
            headerStyles={{ fillColor: "red" }}
            title="Lista de Secciones"
            filename="reporte"
          >
            {(props) => (
              <button {...props} style={styles.button}>
                📄 Exportar como PDF
              </button>
            )}
          </ExportAsPdf>
        </div>

        {/* Exportar a CSV */}
        <div style={styles.card}>
          <h3>Exportar a CSV</h3>
          <ExportAsCsv
            data={data}
            filename="datos_csv"
          >
            {(props) => (
              <button {...props} style={styles.button}>
                📝 Exportar como CSV
              </button>
            )}
          </ExportAsCsv>
        </div>

        {/* Copiar tabla al portapapeles */}
        <div style={styles.card}>
          <h3>Copiar Tabla</h3>
          <CopyToClipboard
            data={data}
            headers={["CreatedBy", "Age", "Something Else"]}
          >
            {(props) => (
              <button 
                onClick={props.onClick}
                style={{
                  ...styles.button,
                  ...(props.isCopied ? styles.copiedButton : {})
                }}
              >
                {props.isCopied ? "✅ Copiado" : "📋 Copiar Tabla"}
              </button>
            )}
          </CopyToClipboard>
        </div>

        {/* Copiar texto al portapapeles */}
        <div style={styles.card}>
          <h3>Copiar Texto</h3>
          <CopyTextToClipboard text="Este es un texto de ejemplo para copiar">
            {(props) => (
              <button 
                onClick={props.onClick}
                style={{
                  ...styles.button,
                  ...(props.isCopied ? styles.copiedButton : {})
                }}
              >
                {props.isCopied ? "✅ Texto Copiado" : "📝 Copiar Texto"}
              </button>
            )}
          </CopyTextToClipboard>
        </div>

        {/* Imprimir documento */}
        <div style={styles.card}>
          <h3>Imprimir Documento</h3>
          <PrintDocument
            data={data}
            headers={["CreatedBy", "Age", "Something Else"]}
            title="Reporte de Datos"
          >
            {(props) => (
              <button {...props} style={styles.button}>
                🖨️ Imprimir Documento
              </button>
            )}
          </PrintDocument>
        </div>

        {/* Convertir Excel a JSON */}
        <div style={styles.card}>
          <h3>Importar Excel</h3>
          <ExcelToJson
            onUploadSuccess={(data) => {
              console.log('Datos importados:', data);
              setExcelData(data);
            }}
            onUploadError={(error) => {
              console.error('Error al importar:', error);
            }}
          >
            {({
              isDragging,
              dragProps,
              onFileUpload,
              error,
              data: importedData,
              file
            }) => (
              <div
                {...dragProps}
                onClick={onFileUpload}
                style={{
                  ...styles.uploadArea,
                  ...(isDragging ? styles.dragging : {}),
                  ...(error ? styles.error : {})
                }}
              >
                {error ? (
                  <div style={styles.errorMessage}>❌ {error}</div>
                ) : (
                  <>
                    <div style={styles.uploadIcon}>📤</div>
                    <p>{file ? `Archivo: ${file.name}` : 'Arrastra un archivo Excel aquí o haz clic para seleccionar'}</p>
                    <p style={styles.smallText}>Formatos soportados: .xls, .xlsx</p>
                  </>
                )}
              </div>
            )}
          </ExcelToJson>
          
          {/* Mostrar datos importados */}
          {excelData && (
            <div style={styles.preview}>
              <h4>Vista previa de datos:</h4>
              <pre style={styles.jsonPreview}>
                {JSON.stringify(Array.isArray(excelData) ? excelData.slice(0, 3) : excelData, null, 2)}
              </pre>
              <p style={styles.smallText}>
                {Array.isArray(excelData) ? 
                  `Mostrando ${Math.min(3, excelData.length)} de ${excelData.length} registros` : 
                  'Datos importados'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Estilos
const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginTop: '30px',
  },
  card: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    border: '1px solid #e9ecef',
  },
  button: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    width: '100%',
    transition: 'background-color 0.2s',
  },
  copiedButton: {
    backgroundColor: '#28a745',
  },
  uploadArea: {
    border: '2px dashed #007bff',
    borderRadius: '8px',
    padding: '30px',
    textAlign: 'center',
    cursor: 'pointer',
    backgroundColor: 'rgba(0, 123, 255, 0.05)',
    transition: 'all 0.3s',
  },
  dragging: {
    backgroundColor: 'rgba(0, 123, 255, 0.1)',
    borderColor: '#0056b3',
  },
  error: {
    borderColor: '#dc3545',
    backgroundColor: 'rgba(220, 53, 69, 0.05)',
  },
  errorMessage: {
    color: '#dc3545',
    fontWeight: 'bold',
  },
  uploadIcon: {
    fontSize: '40px',
    marginBottom: '10px',
  },
  preview: {
    marginTop: '20px',
    padding: '15px',
    backgroundColor: '#e9ecef',
    borderRadius: '6px',
  },
  jsonPreview: {
    backgroundColor: '#f8f9fa',
    padding: '10px',
    borderRadius: '4px',
    fontSize: '12px',
    maxHeight: '200px',
    overflow: 'auto',
  },
  smallText: {
    fontSize: '12px',
    color: '#6c757d',
    marginTop: '5px',
  },
};