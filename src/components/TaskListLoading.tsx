export const TaskListLoading = () => {
  return (
    <div className="space-y-4 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-gray-100 h-28 rounded-2xl border border-gray-200" />
      ))}
    </div>
  );
};
