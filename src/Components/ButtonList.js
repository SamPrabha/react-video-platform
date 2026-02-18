import { Buttons } from "./Buttons"

export const ButtonList = () => {
    const buttonObj = [
        { id: 1, name: 'All' },
        { id: 2, name: 'Music' },
        { id: 3, name: 'Dance' },
        { id: 4, name: 'Podcasts' },
        { id: 5, name: 'Confidence' },
        { id: 6, name: 'Films' },
        { id: 7, name: 'Motivational' },
        { id: 8, name: 'Comedy Nights with Kapil' },
        { id: 9, name: 'Dramedy' }
    ]
    return (
        <div className="flex space-x-3 mx-auto">
            {
                buttonObj.map((button) => <Buttons key={button.id} buttonObj={button} />)
            }
        </div>
    )
}

