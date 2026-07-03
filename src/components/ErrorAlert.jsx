const ErrorAlert = ({ message = 'Ocurrió un error al cargar los datos.' }) => (
  <div className="max-w-md mx-auto p-4">
    <div className="alert alert-error">
      <span>{message}</span>
    </div>
  </div>
);

export default ErrorAlert;