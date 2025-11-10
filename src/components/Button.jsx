const Button = () => {
  return (
    <>
      <div className="grid place-content-center bg-slate-900">
        <button className="bg-sky-700 text-center mt-2 text-white text-base p-2 pl-24 pr-24 rounded-xl dark:bg-green-500 hover:bg-purple-600 hover:text-black ">
          Buy Now
        </button>
        <div className="text-center my-4">
            <p className="text-white sm:text-yellow-500 md:text-green-500">Lorem, ipsum dolor.</p>
        </div>
      </div>
    </>
  );
};

export default Button;
