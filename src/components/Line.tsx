const Line = ({ color = 'black', marginHeight = 5 }) =>
  <div style={ {
    backgroundColor: color,
    height: 1,
    marginBottom: marginHeight,
    marginTop: marginHeight
  } }/>

export default Line;
