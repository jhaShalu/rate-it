export const Button = ({type, title, handler}) => {
  return  <button type={type} onClick={handler}>{title}</button>;
}
