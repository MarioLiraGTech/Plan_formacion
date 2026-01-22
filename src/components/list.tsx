import { useTaskActions } from "../functions/useTaskConvex";
import { Listunit } from "./listunit";

export function ListTask() {
    const { readquery } = useTaskActions();

    return (
        <>
            {readquery.map((item) => (
                <div className="flex justify-start items-center mb-2" key={item._id}>
                    <Listunit
                        task={item}
                    />
                </div>
            ))}
        </>
    );
}