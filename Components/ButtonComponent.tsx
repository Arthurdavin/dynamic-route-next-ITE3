type test = {
  name?: string;
  background:string;
}

export default function ButtonComponent({name="Button",background}:test) {
  return (
    <div>
        <button 
        style={{backgroundColor:background}}
        className='px-8 py-4'>{name}</button>
    </div>
  )
}
