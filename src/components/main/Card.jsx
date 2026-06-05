



const Card = ({ model }) => {
  
  
  return (
    <div className="card bg-base-100 shadow-sm">

      <div className="flex justify-between items-center p-4">
        <img
          className="h-[96px] w-[96px]"
          src={model.icon}
          alt=""
        />

        <span className="badge badge-warning text-xl font-bold bg-amber-100 rounded-2xl">
          {model.taq}
        </span>
      </div>

      <div className="card-body">

        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-bold">
            {model.name}
          </h2>

          <h3>{model.description}</h3>

          <span className="text-xl">
            {model.price}/{model.period}
          </span>
        </div>

        <p>{model.features}</p>

        <div className="mt-6">
          <button  className="btn btn-primary rounded-3xl w-full"
        
 
         >
            Buy Now
          </button>
        </div>

      </div>
    </div>
  );
};

export default Card;