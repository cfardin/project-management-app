import { useGetTasksQuery, useUpdateTaskStatusMutation } from "@/state/api";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Task as TaskType } from "@/state/api";
import { EllipsisVertical, MessageSquareMore, Plus } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";

type BoardProps = {
    id: string;
    setIsModalNewTaskOpen: (isOpen: boolean) => void;
};

const taskStatus = ["To Do", "Work In Progress", "Under Review", "Completed"];

const statusColor: Record<string, string> = {
    "To Do": "#2563EB",
    "Work In Progress": "#059669",
    "Under Review": "#D97706",
    Completed: "#6B7280",
};

const priorityStyle = (priority?: string) => {
    switch (priority) {
        case "Urgent":
            return "bg-red-100 text-red-700";
        case "High":
            return "bg-yellow-100 text-yellow-700";
        case "Medium":
            return "bg-green-100 text-green-700";
        case "Low":
            return "bg-blue-100 text-blue-700";
        default:
            return "bg-gray-100 text-gray-700";
    }
};

const fmt = (d?: string) => (d ? format(new Date(d), "MMM d") : "");

const BoardView = ({ id, setIsModalNewTaskOpen }: BoardProps) => {
    const { data: tasks, isLoading, error } = useGetTasksQuery({
        projectId: Number(id),
    });
    const [updateTaskStatus] = useUpdateTaskStatusMutation();

    const moveTask = (taskId: number, toStatus: string) => {
        updateTaskStatus({ taskId, status: toStatus });
    };

    if (isLoading) return <div className="p-4">Loading...</div>;
    if (error) return <div className="p-4">An error occurred while fetching data</div>;

    return (
        <DndProvider backend={HTML5Backend}>
            <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 xl:grid-cols-4">
                {taskStatus.map((status) => (
                    <TaskColumn
                        key={status}
                        status={status}
                        tasks={tasks || []}
                        moveTask={moveTask}
                        setIsModalNewTaskOpen={setIsModalNewTaskOpen}
                    />
                ))}
            </div>
        </DndProvider>
    );
};

type TaskColumnProps = {
    status: string;
    tasks: TaskType[];
    moveTask: (taskId: number, toStatus: string) => void;
    setIsModalNewTaskOpen: (isOpen: boolean) => void;
};

const TaskColumn = ({
    status,
    tasks,
    moveTask,
    setIsModalNewTaskOpen,
}: TaskColumnProps) => {
    const [{ isOver }, drop] = useDrop(() => ({
        accept: "task",
        drop: (item: { id: number }) => moveTask(item.id, status),
        collect: (monitor) => ({ isOver: !!monitor.isOver() }),
    }));

    const columnTasks = tasks.filter((task) => task.status === status);

    return (
        <div
            ref={(instance) => {
                drop(instance);
            }}
            className={`flex min-h-[200px] flex-col rounded-xl bg-gray-50 p-2 transition-colors dark:bg-dark-bg ${
                isOver ? "bg-blue-50 ring-2 ring-blue-300 dark:bg-neutral-900" : ""
            }`}
        >
            {/* column header */}
            <div
                className="mb-3 flex items-center justify-between rounded-lg bg-white px-4 py-3 shadow-sm dark:bg-dark-secondary"
                style={{ borderTop: `3px solid ${statusColor[status]}` }}
            >
                <h3 className="flex items-center gap-2 font-semibold dark:text-white">
                    {status}
                    <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs dark:bg-dark-tertiary">
                        {columnTasks.length}
                    </span>
                </h3>
                <button
                    className="flex h-6 w-6 items-center justify-center rounded bg-gray-200 hover:bg-gray-300 dark:bg-dark-tertiary dark:text-white"
                    onClick={() => setIsModalNewTaskOpen(true)}
                >
                    <Plus size={16} />
                </button>
            </div>

            {/* cards */}
            <div className="flex flex-col gap-3">
                {columnTasks.map((task) => (
                    <Task key={task.id} task={task} />
                ))}
            </div>
        </div>
    );
};

const Avatar = ({ src, name }: { src?: string; name: string }) =>
    src ? (
        <Image
            src={`/${src}`}
            alt={name}
            title={name}
            width={28}
            height={28}
            className="h-7 w-7 rounded-full border-2 border-white object-cover dark:border-dark-secondary"
        />
    ) : null;

const Task = ({ task }: { task: TaskType }) => {
    const [{ isDragging }, drag] = useDrag(() => ({
        type: "task",
        item: { id: task.id },
        collect: (monitor) => ({ isDragging: !!monitor.isDragging() }),
    }));

    const tags = task.tags ? task.tags.split(",") : [];
    const attachment = task.attachments?.[0];
    const comments = task.comments?.length ?? 0;
    const dates = [fmt(task.startDate), fmt(task.dueDate)].filter(Boolean).join(" - ");

    return (
        <div
            ref={(instance) => {
                drag(instance);
            }}
            className={`cursor-grab overflow-hidden rounded-lg bg-white shadow-sm transition hover:shadow-md dark:bg-dark-secondary ${
                isDragging ? "opacity-40" : "opacity-100"
            }`}
        >
            {attachment && (
                <Image
                    src={`/${attachment.fileURL}`}
                    alt={attachment.fileName ?? "attachment"}
                    width={400}
                    height={200}
                    className="h-32 w-full object-cover"
                />
            )}

            <div className="flex flex-col gap-3 p-4">
                {/* priority + tags */}
                <div className="flex items-start justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                        {task.priority && (
                            <span
                                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${priorityStyle(task.priority)}`}
                            >
                                {task.priority}
                            </span>
                        )}
                        {tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-700"
                            >
                                {tag.trim()}
                            </span>
                        ))}
                    </div>
                    <EllipsisVertical size={18} className="shrink-0 text-gray-400" />
                </div>

                {/* title + points */}
                <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold dark:text-white">{task.title}</h4>
                    {typeof task.point === "number" && (
                        <span className="shrink-0 text-xs font-semibold text-gray-500 dark:text-neutral-400">
                            {task.point} pts
                        </span>
                    )}
                </div>

                {task.description && (
                    <p className="line-clamp-2 text-sm text-gray-600 dark:text-neutral-400">
                        {task.description}
                    </p>
                )}

                {dates && (
                    <p className="text-xs text-gray-500 dark:text-neutral-500">{dates}</p>
                )}

                {/* footer */}
                <div className="flex items-center justify-between border-t border-gray-100 pt-3 dark:border-stroke-dark">
                    <div className="flex -space-x-2">
                        <Avatar
                            src={task.assignee?.profilePictureUrl}
                            name={task.assignee?.username ?? ""}
                        />
                        <Avatar
                            src={task.author?.profilePictureUrl}
                            name={task.author?.username ?? ""}
                        />
                    </div>
                    <div className="flex items-center gap-1 text-gray-500 dark:text-neutral-400">
                        <MessageSquareMore size={16} />
                        <span className="text-sm">{comments}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BoardView;
