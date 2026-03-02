import { useState, type ChangeEvent } from 'react'
import { type FriendType } from '..'

type SplitBillProps = {
  selectedFriend: FriendType
  onUpdateFriend: (friend: FriendType) => void
}

const SplitBill = ({ selectedFriend, onUpdateFriend }: SplitBillProps) => {
  const [bill, setBill] = useState(0)
  const [yourExpense, setYourExpense] = useState(0)
  const [friendExpense, setFriendExpense] = useState(0)
  const [isMyTreat, setIsMyTreat] = useState<boolean>(true)

  const handleChangeBill = (e: ChangeEvent<HTMLInputElement>) => {
    setBill(+e.target.value)
  }

  const handleChangeYourExpense = (e: ChangeEvent<HTMLInputElement>) => {
    const formYourExpense = +e.target.value

    if (formYourExpense > bill) {
      return
    }

    setYourExpense(formYourExpense)
    setFriendExpense(bill - formYourExpense)
  }

  const handleTreat = (e: ChangeEvent<HTMLSelectElement>) => {
    const formIsMyTreat = e.target.value === 'true'
    setIsMyTreat(formIsMyTreat)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    let updateFriend: FriendType | null = null
    if (isMyTreat) {
      updateFriend = {
        ...selectedFriend,
        balance: selectedFriend.balance - friendExpense,
      }
    } else {
      updateFriend = {
        ...selectedFriend,
        balance: selectedFriend.balance + yourExpense,
      }
    }

    onUpdateFriend(updateFriend)
  }

  return (
    <div>
      <form action="" className="form-split-bill" onSubmit={handleSubmit}>
        <h2>
          split a bill with {selectedFriend.name} {selectedFriend.balance}
        </h2>
        <label htmlFor="bill">💰️ Bill Value</label>
        <input
          type="number"
          name="bill"
          id="bill"
          value={bill}
          onChange={handleChangeBill}
        />
        <label htmlFor="yourExpense">🐨 Your Expense</label>
        <input
          type="number"
          name="yourExpense"
          id="yourExpense"
          value={yourExpense}
          onChange={handleChangeYourExpense}
        />
        <label htmlFor="friendExpense">
          🌛 {selectedFriend.name}'s Expense
        </label>
        <input
          type="number"
          name="friendExpense"
          id="friendExpense"
          value={friendExpense}
          disabled
        />
        <label htmlFor="whoPay">👹 Who is paying the bill?</label>
        <select name="isMyTreat" id="isMyTreat" onChange={handleTreat}>
          <option value="true">You</option>
          <option value="false">{selectedFriend.name}</option>
        </select>
        <button className="button" type="submit">
          Split bill
        </button>
      </form>
    </div>
  )
}

export default SplitBill
