import PropTypes from 'prop-types';

const RadioGroup = ({ options, selected, onChange, groupLabel }) => {
  return (
    <div>
      <p className="text-[14px] font-medium text-[#1A1A1A] mb-2">{groupLabel}</p>
      <div className="flex items-center gap-6">
        {options.map((option) => {
          const isSelected = selected === option.value;
          return (
            <div
              key={option.value}
              className="flex items-center gap-1.5 cursor-pointer"
              onClick={() => onChange(option.value)}
            >
              <div
                className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center ${
                  isSelected ? 'border-[#6C4EF2] bg-[#6C4EF2]' : 'border-[#D0D0D0] bg-white'
                }`}
              >
                {isSelected && (
                  <div className="w-[8px] h-[8px] rounded-full bg-white" />
                )}
              </div>
              <span className="text-[14px] text-[#1A1A1A]">{option.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

RadioGroup.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    })
  ).isRequired,
  selected: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  groupLabel: PropTypes.string.isRequired,
};

export default RadioGroup;
