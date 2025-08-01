import { Spinner } from "@/components/loading/Spinner"
import { Button } from "@/components/ui/button"

type SubmitButtomType={
    isPendding:boolean
}
export const SubmitButtom=({isPendding}:SubmitButtomType)=>{

    return(
        <Button
        disabled={isPendding}
         type="submit"
        >
            {isPendding ?<Spinner/>:"Submit"}
        </Button>
    )
}