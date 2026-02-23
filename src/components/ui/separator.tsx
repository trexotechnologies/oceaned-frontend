import { cn } from '@/lib/utils';

const Separator = ({ bg }: { bg?: string }) => {
  return (
    <hr
      className={cn(
        'my-3 border-b-[0.25px] border-l-0 border-r-0 border-t-0 border-[#F4F6F9]',
        bg
      )}
    />
  );
};

export default Separator;
