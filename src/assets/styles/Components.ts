import styled from "styled-components";

// Header styles

export const HeaderStyle = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  z-index: 40;

  .headercontent {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 auto;
    gap: 40px;
    padding: 35px;
    background-color: #c23232ff ;

    .link {
      color: white;
      text-decoration: none;
      font-size: 22px;
      font-weight: 500;
      padding: 10px 60px;
      background-color: transparent;
      border-radius: 40px;
      transition: 0.5s;
      border: 10px solid #00054dff;
      text-shadow: 2px 2px 5px #282e81ff;
      box-shadow: 1px 1px 8px #00054dff;
      color: #00054dff;

      &:hover {
        
        color: #38629A;
        background-color: #00054dff;
        border: 2px solid #38629A;
      }
    }

    @media screen and (max-width: 660px) {
      gap: 0;
      justify-content: space-evenly;

      .link {
        padding: 10px 20px;
        font-size: 18px;
      }
    }

    @media screen and (max-width: 660px) {
      .link {
        padding: 10px;
        font-size: 14px;
      }
    }
  }
`;

// Search Form Styles

export const FormStyle = styled.form`
  margin: 160px 0 80px;
  display: flex;
  justify-content: center;

  .Search {
    width: 50%;
    border-radius: 10px;
    height: 45px;
    border: 3px solid #00054dff;
    padding-left: 20px;
    background-color: transparent;
    color: #00054dff;
    font-weight: 900;
  }

  div{
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
  }
  
  
  i{
    color: #00054dff;
    font-size: 40px;
    cursor: pointer;
    transition: all.3s;
    box-shadow: 3px 3px 5px black;
    border-radius: 100%;
    transform: scale(1.1);
    &:hover{
      box-shadow: 1px 1px 3px black;
      transform: scale(1);
    }
  }
 

    @media screen and (max-width: 660px) {
      width: 100%;
      
      .searchForm{
        flex-direction: column;
      }
    }
  
`;



// scroll top 

export const StyledScrollTop = styled.div`
  position: fixed;
  right: 50px;
  bottom: 50px;
  font-size: 50px;
  color:#F8BF28 ;
  cursor: pointer;
  transition: .3s;
  &:hover{
      transform:scale(1.1);
    }


`