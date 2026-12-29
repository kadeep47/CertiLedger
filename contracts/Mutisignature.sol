pragma solidity 0.4.24;
contract Ballot {

    struct Documents {
        string aadhar;
    }

    struct MultiSig
    {
        
        address inst;
        address stud;
        Documents documents;      
    }

    mapping(address=>MultiSig) public wallets ;

    function createNewMultiSigbyUser(address instituteaddress) public {
        MultiSig storage wa = wallets[msg.sender];
        wa.inst = instituteaddress;
        wa.stud = msg.sender;
    }

    function uploadAadhar(string a) public {
        MultiSig storage wa = wallets[msg.sender];
        wa.documents.aadhar = a;
    }
}

