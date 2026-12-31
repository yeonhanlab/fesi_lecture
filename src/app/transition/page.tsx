import "./transition.css";

export default function TransitionPage() {
    return (
    <div className = "flex gap-20">
        <div className={"box"}>css</div>
        <div className={"flex h-50 w-50 items-center justify-center bg-alert text-white transition-transform duration-500 ease-in-out delay-200 hover:scale-150"}>
        tailwind
        </div>
         </div>
    );
}