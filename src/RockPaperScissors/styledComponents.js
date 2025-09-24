import styled from 'styled-components'

export const AppContainer = styled.div`
  background-color: #223a5f;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const ResultContainer = styled.div`
    width: 65%;
    border: 2px solid: #ffffff;
    border-radius: 10px;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    margin-top: 60px;
    align-items: center;
`

export const Option = styled.h1`
  color: #ffffff;
  font-size: 16px;
  font-family: 'Roboto';
  font-weight: 700;
`

export const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
`
export const ScoreContainer = styled.div`
  background-color: #ffffff;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-left: 30px;
  padding-right: 30px;
`

export const ScorePhrase = styled.p`
  color: #223a5f;
  font-size: 15px;
  font-family: 'Roboto';
  font-weight: 700;
`

export const ScoreNumber = styled.p`
  color: #223a5f;
  font-size: 16px;
  font-family: 'Roboto';
  font-weight: 700;
`

export const GameViewContainer = styled.div`
  height: 60vh;
  width: 65%;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const GameOptionsList = styled.ul`
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  padding-left: 0px;
  max-width: 480px;
  margin-left: 0px;
  flex-wrap: wrap;
`

export const PopupContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`

export const TriggerButton = styled.button`
  width: 100px;
  background-color: #ffffff;
  color: #223a5f;
  border: none;
  border-radius: 5px;
  padding: 8px 15px 8px 15px;
  margin: 8px;
  font-size: 15px;
  font-family: 'Roboto';
  font-weight: 400;
  outline: none;
  cursor: pointer;
`

export const CloseButton = styled.button`
  background-color: transparent;
  border: none;
  outline: none;
  cursor: pointer;
`

export const PopupImage = styled.img`
  width: 90%;
  align-self: center;
`
export const PopupBody = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-strt;
  padding: 20px;
`

export const GameResultViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 560px;
`

export const SelectedOptionsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 80%;
  max-width: 600px;
`

export const GameUserOptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const GameParticipantText = styled.p`
  color: #ffffff;
  font-size: 20px;
  font-family: 'Roboto';
  font-weight: 700;
`

export const GameParticipantChoiceImage = styled.img`
  height: 170px;
  width: 170px;
`

export const ResultText = styled.p`
  color: #ffffff;
  font-size: 24px;
  font-family: 'Roboto';
  font-weight: 700;
  text-align: center;
`

export const PlayAgainButton = styled.button`
  background-color: #ffffff;
  color: #223a5f;
  font-size: 16px;
  font-family: 'Roboto';
  font-weight: 400;
  align-self: center;
  padding: 8px 15px 8px 15px;
  margin: 8px;
  border: none;
  border-radius: 5px;
  outline: none;
  cursor: pointer;
`
