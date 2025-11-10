const Card = () => {
  return (
    <div className="sm:flex sm:flex-wrap place-content-center">
      <div className="p-6 m-4 lg:w-[20%] sm:w-[44%] sm:max-a bg-white rounded-xl shadow-lg flex items-center space-x-4">
        <div>
          <img
            className="h-12 w-12"
            src="https://pwskills.com/images/homePage/statistics1.png"
            alt=""
          />
        </div>
        <div>
          <div className="text-xl font-medium text-black">
          55%
            <p className="text-slate-500 text-sm">Average Salary Hike</p>
          </div>
        </div>
      </div>
      <div className="p-6 m-4 lg:w-[20%] sm:w-[44%] sm:max-a bg-white rounded-xl shadow-lg flex items-center space-x-4">
        <div>
          <img
            className="h-12 w-12"
            src="https://pwskills.com/images/homePage/statistics2.png"
            alt=""
          />
        </div>
        <div>
          <div className="text-xl font-medium text-black">
          600+
            <p className="text-slate-500 text-sm">Different Courses</p>
          </div>
        </div>
      </div>
      <div className="p-6 m-4 lg:w-[20%] sm:w-[44%] sm:max-a bg-white rounded-xl shadow-lg flex items-center space-x-4">
        <div>
          <img
            className="h-12 w-12"
            src="https://pwskills.com/images/homePage/statistics3.png"
            alt=""
          />
        </div>
        <div>
          <div className="text-xl font-medium text-black">
          12000+
            <p className="text-slate-500 text-sm">Career Transitions</p>
          </div>
        </div>
      </div>
      <div className="p-6 m-4 lg:w-[20%] sm:w-[44%] sm:max-a bg-white rounded-xl shadow-lg flex items-center space-x-4">
        <div>
          <img
            className="h-12 w-12"
            src="https://pwskills.com/images/homePage/statistics4.png"
            alt=""
          />
        </div>
        <div>
          <div className="text-xl font-medium text-black">
          400+
            <p className="text-slate-500 text-sm">Hiring Partners</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
